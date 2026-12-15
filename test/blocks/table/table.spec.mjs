import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';

const source = await readFile(new URL('../../../src/pages/blocks/table/table.js', import.meta.url), 'utf8');
const moduleURL = `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`;
const stylesheet = await readFile(new URL('../../../src/pages/blocks/table/table.css', import.meta.url), 'utf8');
const manifest = JSON.parse(await readFile(new URL('../../../static/blocks/blocks.json', import.meta.url), 'utf8'));

test.beforeEach(async ({ page }) => {
  await page.setContent(`
    <main><div class="table-wrapper"><div class="table block">
      <div><div>Key</div><div>Value</div></div>
      <div><div><a href="/commerce/storefront/">Checkout</a></div><div><strong>Continue</strong></div></div>
      <div><div>Message</div><div>First line&lt;br/&gt;Second line</div></div>
    </div></div></main>`);
  await page.addStyleTag({ content: stylesheet });
});

async function decorateFixture(page) {
  await page.evaluate(async (url) => {
    const { default: decorate } = await import(url);
    await decorate(document.querySelector('.table'));
  }, moduleURL);
}

async function setRows(page, rows) {
  await page.locator('.table').evaluate((block, values) => {
    block.replaceChildren(...values.map((cells) => {
      const row = document.createElement('div');
      for (const content of cells) {
        const column = document.createElement('div');
        column.innerHTML = content;
        row.append(column);
      }
      return row;
    }));
  }, rows);
}

test('renders semantic headers and body rows', async ({ page }) => {
  await decorateFixture(page);
  await expect(page.locator('.table')).toHaveAttribute('daa-lh', 'table');
  await expect(page.locator('.table')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('table')).toHaveClass('spectrum-Table spectrum-Table--sizeM spectrum-Table--spacious');
  await expect(page.locator('thead th[scope="col"]')).toHaveCount(2);
  await expect(page.locator('tbody tr')).toHaveCount(2);
  await expect(page.locator('tbody td')).toHaveCount(4);
});

test('preserves links, formatting, and escaped line breaks', async ({ page }) => {
  await decorateFixture(page);
  await expect(page.locator('tbody a')).toHaveAttribute('href', '/commerce/storefront/');
  await expect(page.locator('tbody strong')).toHaveText('Continue');
  await expect(page.locator('tbody br')).toHaveCount(1);
  await expect(page.locator('tbody tr').last().locator('td').last()).toHaveText('First lineSecond line');
});

test('supports the no-header variant', async ({ page }) => {
  await page.locator('.table').evaluate((block) => block.classList.add('no-header'));
  await decorateFixture(page);
  await expect(page.locator('thead')).toHaveCount(0);
  await expect(page.locator('th')).toHaveCount(0);
  await expect(page.locator('tbody tr')).toHaveCount(3);
  await expect(page.locator('tbody tr').first().locator('td')).toHaveText(['Key', 'Value']);
});

test('handles an empty block', async ({ page }) => {
  await page.locator('.table').evaluate((block) => block.replaceChildren());
  await decorateFixture(page);
  await expect(page.locator('table')).toHaveCount(1);
  await expect(page.locator('tbody')).toHaveCount(1);
  await expect(page.locator('tr')).toHaveCount(0);
});

test('registers both project-owned assets without removing the homepage', async () => {
  expect(manifest.table).toEqual({ js: 'table/table.js', css: 'table/table.css' });
  expect(manifest.storefronthome).toEqual({
    js: 'storefronthome/storefronthome.js', css: 'storefronthome/storefronthome.css',
  });
});

test('supports the bordered variant', async ({ page }) => {
  await page.locator('.table').evaluate((block) => block.classList.add('bordered'));
  await decorateFixture(page);
  await expect(page.locator('th').first()).toHaveCSS('border-top-style', 'solid');
  await expect(page.locator('td').first()).toHaveCSS('border-right-style', 'solid');
});

for (const width of [375, 1280]) {
  test(`block-example borders and equal columns at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 720 });
    await page.locator('html').evaluate((element) => element.setAttribute('dir', 'ltr'));
    await decorateFixture(page);
    const cells = page.locator('tbody tr').first().locator('td');
    await expect(cells.last()).toHaveCSS('border-left-style', 'none');
    await page.locator('.table').evaluate((block) => block.classList.add('block-example'));
    await expect(page.locator('th').first()).toHaveCSS('background-color', 'rgb(237, 238, 243)');
    await expect(page.locator('th').first()).toHaveCSS('text-align', 'center');
    await expect(page.locator('th').first()).toHaveCSS('text-transform', 'none');
    for (const cell of await page.locator('th, td').all()) {
      for (const side of ['top', 'right', 'bottom', 'left']) {
        await expect(cell).toHaveCSS(`border-${side}`, '1px solid rgb(193, 195, 200)');
      }
    }
    const first = await cells.first().boundingBox();
    const last = await cells.last().boundingBox();
    expect(Math.abs(first.width - last.width)).toBeLessThanOrEqual(1);
    await page.locator('.table').evaluate((block) => block.classList.remove('block-example'));
    await expect(cells.last()).toHaveCSS('border-left-style', 'none');
  });
}

for (const content of [
  '[[table:block-example]] Section-Metadata',
  '<p>[[table:block-example]] Section-Metadata</p>',
]) {
  test(`block-example merges the full header: ${content}`, async ({ page }) => {
    await setRows(page, [[content, '<p> </p>'], ['Style', '<em>light (optional)</em>'], ['Gap', '']]);
    await decorateFixture(page);
    await expect(page.locator('.table')).toHaveClass(/block-example/);
    await expect(page.locator('thead th')).toHaveCount(1);
    await expect(page.locator('thead th')).toHaveText('Section-Metadata');
    await expect(page.locator('thead th')).toHaveAttribute('colspan', '2');
    await expect(page.locator('thead th')).toHaveAttribute('scope', 'colgroup');
    await expect(page.locator('thead th')).toHaveCSS('text-transform', 'none');
    await expect(page.locator('tbody tr').first().locator('td')).toHaveCount(2);
    await expect(page.locator('tbody tr').last().locator('td')).toHaveText(['Gap', '']);
    await expect(page.locator('tbody em')).toHaveText('light (optional)');
    await expect(page.locator('tbody em')).toHaveCSS('font-style', 'italic');
    await expect(page.locator('tbody em')).toHaveCSS('color', 'rgb(85, 89, 98)');
    await expect(page.locator('tbody [colspan]')).toHaveCount(0);
    await expect(page.locator('table')).not.toContainText('[[table:');
  });
}

test('block-example supports a single column and formatted header content', async ({ page }) => {
  await setRows(page, [['[[table:block-example]] <a href="/example"><strong>Hero</strong></a>'], ['Content']]);
  await decorateFixture(page);
  await expect(page.locator('thead th')).toHaveAttribute('colspan', '1');
  await expect(page.locator('thead th')).toHaveAttribute('scope', 'col');
  await expect(page.locator('thead a')).toHaveAttribute('href', '/example');
  await expect(page.locator('thead strong')).toHaveText('Hero');
});

for (const content of [
  'Keep me',
  '<a href="/keep"></a>',
  '<img alt="" src="data:,">',
  '<input value="Keep me">',
  '<span role="img" aria-label="Information"></span>',
  '<span class="icon"></span>',
  '<div id="section-anchor"></div>',
]) {
  test(`block-example preserves meaningful header placeholders: ${content}`, async ({ page }) => {
    await setRows(page, [['[[table:block-example]] Group', content], ['Style', 'light']]);
    await decorateFixture(page);
    await expect(page.locator('.table')).not.toHaveClass(/block-example/);
    await expect(page.locator('thead th')).toHaveCount(2);
    await expect(page.locator('thead th').first()).toHaveText('[[table:block-example]] Group');
    await expect(page.locator('thead th').last()).toHaveJSProperty('innerHTML', content);
    await expect(page.locator('thead [colspan]')).toHaveCount(0);
  });
}

for (const content of [
  '<code>[[table:block-example]]</code>',
  '<a href="/example">[[table:block-example]]</a>',
  '<p><code>[[table:block-example]]</code></p>',
  'Example: [[table:block-example]]',
  '[[table:unknown]]',
  '[[table:block-example]',
  '[[table:styled-header]] [[colspan:2]] Group',
  '[[colspan:2]] Group',
]) {
  test(`preserves literal or unsupported markers: ${content}`, async ({ page }) => {
    await setRows(page, [[content, ''], ['Style', 'light']]);
    await decorateFixture(page);
    await expect(page.locator('.table')).not.toHaveClass(/block-example/);
    await expect(page.locator('thead th')).toHaveCount(2);
    await expect(page.locator('thead th').first()).toHaveJSProperty('innerHTML', content);
    await expect(page.locator('thead [colspan]')).toHaveCount(0);
  });
}

test('ignores block-example markers outside the first header cell', async ({ page }) => {
  await setRows(page, [
    ['Name', '[[table:block-example]] Details'],
    ['[[table:block-example]] Summary', ''],
  ]);
  await decorateFixture(page);
  await expect(page.locator('.table')).not.toHaveClass(/block-example/);
  await expect(page.locator('thead th').last()).toHaveText('[[table:block-example]] Details');
  await expect(page.locator('tbody td')).toHaveText(['[[table:block-example]] Summary', '']);
});

test('ignores block-example in a table without a header', async ({ page }) => {
  await setRows(page, [['[[table:block-example]] Summary', '']]);
  await page.locator('.table').evaluate((block) => block.classList.add('no-header'));
  await decorateFixture(page);
  await expect(page.locator('.table')).not.toHaveClass(/block-example/);
  await expect(page.locator('tbody td')).toHaveText(['[[table:block-example]] Summary', '']);
});

for (const width of [375, 1280]) {
  test(`block-example keeps its reference styling at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 720 });
    await page.locator('html').evaluate((element) => {
      element.setAttribute('dir', 'ltr');
      element.style.fontSize = '20px';
    });
    await setRows(page, [
      ['<p>[[table:block-example]] section-metadata</p>', ''],
      ['<p>Style</p>', '<p><em>light (optional)</em></p>'],
      ['Column Width', '<em>30% (optional)</em>'],
    ]);
    await decorateFixture(page);
    const header = page.locator('thead th');
    await expect(header).toHaveCSS('text-align', 'center');
    await expect(header).toHaveCSS('font-weight', '700');
    await expect(header).toHaveCSS('font-size', '20px');
    await expect(header).toHaveCSS('color', 'rgb(53, 56, 65)');
    await expect(header).toHaveCSS('letter-spacing', 'normal');
    await expect(header.locator('p')).toHaveCSS('margin', '0px');
    for (const cell of await page.locator('th, td').all()) {
      await expect(cell).toHaveCSS('padding', '12px');
      await expect(cell).toHaveCSS('font-size', '20px');
      await expect(cell).toHaveCSS('line-height', '30px');
    }
    for (const row of await page.locator('tbody tr').all()) {
      await expect(row.locator('td')).toHaveCount(2);
      await expect(row.locator('td').last()).toHaveCSS('border-left', '1px solid rgb(193, 195, 200)');
    }
    await expect(page.locator('tbody td').first()).toHaveCSS('text-align', 'left');
    await expect(page.locator('tbody td').first()).toHaveCSS('font-weight', '400');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

for (const width of [375, 1280]) {
  test(`contains long cell content at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    const content = 'LongDictionaryKey'.repeat(30);
    await page.locator('.table > div').last().locator('div').last()
      .evaluate((cell, value) => { cell.textContent = value; }, content);
    await decorateFixture(page);
    await expect(page.locator('tbody tr').last().locator('td').last()).toHaveText(content);
    await expect(page.locator('.table-wrapper')).toHaveCSS('overflow-x', 'auto');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(page.locator('tbody a')).toBeVisible();
  });
}
