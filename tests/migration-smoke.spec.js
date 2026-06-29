import { test as base, expect } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const expectedMigrationCases = [
  'ASYNC_COMPONENT_FACTORY',
  'ASYNC_COMPONENT_OPTIONS',
  'ATTRS_INCLUDES_CLASS_STYLE',
  'ATTR_FALSE_VALUE',
  'COMPONENT_MODEL_OPTION',
  'COMPONENT_V_MODEL_VALUE_INPUT',
  'CUSTOM_DIRECTIVE_HOOKS',
  'EMITS_OPTION_DOUBLE_NATIVE_RISK',
  'FILTERS',
  'FUNCTIONAL_SFC_TEMPLATE',
  'FUNCTIONAL_TRUE_RENDER_CONTEXT',
  'GLOBAL_API_COMPONENT_AND_IS_ATTR',
  'GLOBAL_EXTEND_AND_PROPS_DATA',
  'INLINE_TEMPLATE',
  'INSTANCE_CHILDREN',
  'INSTANCE_DESTROY',
  'INSTANCE_EVENT_EMITTER',
  'IS_ATTR_ON_NATIVE_ELEMENT',
  'KEY_SAME_BRANCH_REUSE',
  'LIFECYCLE_AND_VNODE_HOOK_EVENTS',
  'LISTENERS_MERGED_INTO_ATTRS',
  'OPTIONS_DATA_MERGE',
  'PLAIN_TEMPLATE_ELEMENT',
  'PROPS_DEFAULT_THIS',
  'RENDER_FUNCTION_API',
  'SCOPED_SLOTS_UNIFICATION',
  'SET_DELETE',
  'TEMPLATE_V_FOR_KEY_PLACEMENT',
  'TRANSITION_AS_ROOT',
  'TRANSITION_AS_ROOT_USAGE',
  'TRANSITION_CLASS_RENAME',
  'TRANSITION_GROUP_ROOT',
  'V_BIND_OBJECT_ORDER',
  'V_BIND_SYNC',
  'V_IF_V_FOR_PRECEDENCE',
  'V_ON_KEYCODE_MODIFIER',
  'V_ON_NATIVE',
  'WATCH_ARRAY_MUTATION'
]

async function collectMigrationCases(page) {
  return page.locator('[data-migration-case]').evaluateAll((nodes) =>
    nodes.map((node) => ({
      caseName: node.getAttribute('data-migration-case'),
      tagName: node.tagName.toLowerCase(),
      text: node.textContent.replace(/\s+/g, ' ').trim().slice(0, 180)
    }))
  )
}

async function recordDiagnostics(testInfo, diagnostics, extra = {}) {
  const migrationCases = diagnostics.page ? await collectMigrationCases(diagnostics.page) : []
  const payload = {
    test: testInfo.title,
    status: testInfo.status,
    expectedStatus: testInfo.expectedStatus,
    url: diagnostics.page ? diagnostics.page.url() : null,
    consoleMessages: diagnostics.consoleMessages,
    pageErrors: diagnostics.pageErrors,
    failedRequests: diagnostics.failedRequests,
    migrationCaseCount: migrationCases.length,
    migrationCases,
    ...(diagnostics.extra || {}),
    ...extra
  }

  await testInfo.attach('migration-diagnostics', {
    body: JSON.stringify(payload, null, 2),
    contentType: 'application/json'
  })

  const dir = path.join(testInfo.project.outputDir, 'migration-diagnostics')
  await mkdir(dir, { recursive: true })
  await writeFile(
    path.join(dir, `${testInfo.title.replace(/[^a-z0-9가-힣]+/gi, '-').toLowerCase()}.json`),
    JSON.stringify(payload, null, 2)
  )
}

function attachDiagnostics(page) {
  const diagnostics = {
    page,
    consoleMessages: [],
    pageErrors: [],
    failedRequests: []
  }

  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type())) {
      diagnostics.consoleMessages.push({
        type: message.type(),
        text: message.text(),
        location: message.location()
      })
    }
  })

  page.on('pageerror', (error) => {
    diagnostics.pageErrors.push({
      name: error.name,
      message: error.message,
      stack: error.stack
    })
  })

  page.on('requestfailed', (request) => {
    diagnostics.failedRequests.push({
      url: request.url(),
      method: request.method(),
      failure: request.failure()
    })
  })

  return diagnostics
}

async function assertNoRuntimeProblems(diagnostics) {
  expect.soft(diagnostics.pageErrors, 'page runtime errors').toEqual([])
  expect.soft(diagnostics.failedRequests, 'failed network requests').toEqual([])
  expect.soft(diagnostics.consoleMessages, 'console warnings/errors').toEqual([])
}

const test = base.extend({
  diagnostics: [
    async ({ page }, use, testInfo) => {
      const diagnostics = attachDiagnostics(page)
      await use(diagnostics)
      await recordDiagnostics(testInfo, diagnostics)
    },
    { auto: true }
  ]
})

test.beforeEach(async ({ page }) => {
  await page.goto('/index.html')
  await expect(page.getByRole('heading', { name: 'Vue 2.7.14 Migration Lab' })).toBeVisible()
})

test('renders every migration case marker and collects inventory', async ({ page, diagnostics }) => {
  const cases = await collectMigrationCases(page)
  const uniqueCases = [...new Set(cases.map((item) => item.caseName))].sort()
  const missingCases = expectedMigrationCases.filter((caseName) => !uniqueCases.includes(caseName))
  diagnostics.extra = { uniqueCases, missingCases }

  expect(cases.length).toBeGreaterThanOrEqual(40)
  expect(missingCases).toEqual([])
  await assertNoRuntimeProblems(diagnostics)
})

test('exercises template directive migration behaviors', async ({ page, diagnostics }) => {
  await page.locator('[data-migration-case="COMPONENT_V_MODEL_VALUE_INPUT"] input').fill('Migrated title probe')
  await expect(page.getByText('Migrated title probe / Synced title / checked')).toBeVisible()

  await page.locator('[data-migration-case="V_BIND_SYNC"] input').fill('Synced from test')
  await expect(page.getByText('Migrated title probe / Synced from test / checked')).toBeVisible()

  await page.locator('[data-migration-case="COMPONENT_MODEL_OPTION"]').click()
  await expect(page.getByText('Migrated title probe / Synced from test / unchecked')).toBeVisible()

  const branchInput = page.locator('[data-migration-case="KEY_SAME_BRANCH_REUSE"] input')
  await branchInput.fill('same-key-value')
  await page.getByRole('button', { name: 'toggle branch' }).click()
  await expect(page.getByPlaceholder('username branch')).toHaveValue('same-key-value')

  await expect(page.locator('[data-migration-case="V_IF_V_FOR_PRECEDENCE"] li')).toHaveCount(2)
  await expect(page.locator('[data-migration-case="TEMPLATE_V_FOR_KEY_PLACEMENT"] strong')).toHaveCount(2)
  await expect(page.locator('[data-migration-case="V_BIND_OBJECT_ORDER"]')).toHaveAttribute('id', 'literal-id')

  await page.locator('[data-migration-case="V_ON_KEYCODE_MODIFIER"]').press('Enter')
  await expect(page.getByText('keyCode enter')).toBeVisible()

  await expect(page.locator('[data-migration-case="ATTR_FALSE_VALUE"]')).not.toHaveAttribute('aria-selected')
  await expect(page.locator('[data-migration-case="ATTR_FALSE_VALUE"]')).toHaveAttribute('draggable', 'false')
  await expect(page.locator('[data-migration-case="ATTR_FALSE_VALUE"]')).toHaveAttribute('spellcheck', 'false')
  await assertNoRuntimeProblems(diagnostics)
})

test('exercises component, event, and render migration behaviors', async ({ page, diagnostics }) => {
  await expect(page.locator('[data-migration-case="FUNCTIONAL_TRUE_RENDER_CONTEXT"]')).toContainText(
    'functional: true render component'
  )
  await expect(page.locator('[data-migration-case="FUNCTIONAL_SFC_TEMPLATE"]')).toContainText(
    'functional SFC template'
  )
  await expect(page.locator('[data-migration-case="ASYNC_COMPONENT_FACTORY"]')).toContainText(
    'Async component loaded with a Vue 2 promise factory'
  )
  await expect(page.locator('[data-migration-case="ASYNC_COMPONENT_OPTIONS"]')).toContainText(
    'Async component loaded through the Vue 2 object syntax'
  )

  await page.locator('#nested-vnode-props').click()
  await expect(page.locator('[data-migration-case="RENDER_FUNCTION_API"]')).toContainText('count 1')
  await expect(page.locator('[data-migration-case="SCOPED_SLOTS_UNIFICATION"]')).toContainText(
    'from $scopedSlots'
  )

  await page.locator('[data-migration-case="V_ON_NATIVE"]').click()
  await expect(page.getByText('native click')).toBeVisible()
  await expect(page.getByText('accepted emit')).toBeVisible()

  await page.locator('[data-migration-case="EMITS_OPTION_DOUBLE_NATIVE_RISK"]').click()
  await expect(page.getByText('re-emitted click')).toBeVisible()

  await page.locator('[data-migration-case="LISTENERS_MERGED_INTO_ATTRS"] input').fill('listener forwarding')
  await expect(page.getByText('forwarded input')).toBeVisible()
  await expect(page.locator('[data-migration-case="ATTRS_INCLUDES_CLASS_STYLE"] input')).toHaveAttribute(
    'id',
    'attrs-demo'
  )

  await assertNoRuntimeProblems(diagnostics)
})

test('exercises removed api and lifecycle migration behaviors', async ({ page, diagnostics }) => {
  await page.getByRole('button', { name: 'emit from parent' }).click()
  await expect(page.locator('[data-migration-case="INSTANCE_EVENT_EMITTER"]')).toContainText('parent emitted')
  await expect(page.locator('[data-migration-case="INSTANCE_EVENT_EMITTER"]')).toContainText('once:parent first only')

  await expect(page.locator('[data-migration-case="INSTANCE_CHILDREN"]')).toContainText('1 direct child')
  await expect(page.locator('[data-migration-case="PROPS_DEFAULT_THIS"]')).toContainText(
    'Vue 2 prototype theme'
  )
  await expect(page.locator('[data-migration-case="CUSTOM_DIRECTIVE_HOOKS"] input')).toHaveAttribute(
    'data-directive-vm',
    'DirectiveProbe'
  )

  await page.getByRole('button', { name: '$set' }).click()
  await expect(page.locator('[data-migration-case="SET_DELETE"] pre')).toContainText('added with $set')
  await page.getByRole('button', { name: '$delete' }).click()
  await expect(page.locator('[data-migration-case="SET_DELETE"] pre')).not.toContainText('note')

  await expect(page.locator('[data-migration-case="INLINE_TEMPLATE"]')).toContainText(
    'child-owned inline template state'
  )
  await expect(page.locator('legacy-meter')).toBeVisible()
  await expect(page.locator('[data-migration-case="IS_ATTR_ON_NATIVE_ELEMENT"] td')).toHaveCount(4)

  await page.getByRole('button', { name: 'toggle hook child' }).click()
  await expect(page.getByText('hook:destroyed')).toBeVisible()

  await assertNoRuntimeProblems(diagnostics)
})

test('exercises other behavior changes and constructor fixtures', async ({ page, diagnostics }) => {
  await expect(page.locator('[data-migration-case="WATCH_ARRAY_MUTATION"]')).toContainText('0 callbacks')
  await page.getByRole('button', { name: 'push()' }).click()
  await expect(page.locator('[data-migration-case="WATCH_ARRAY_MUTATION"]')).toContainText('1 callbacks')
  await page.getByRole('button', { name: 'replace' }).click()
  await expect(page.locator('[data-migration-case="WATCH_ARRAY_MUTATION"]')).toContainText('2 callbacks')

  await expect(page.locator('[data-migration-case="OPTIONS_DATA_MERGE"]')).toContainText('Mixin User')
  await expect(page.locator('[data-migration-case="TRANSITION_GROUP_ROOT"] .moving-chip')).toHaveCount(3)
  await page.getByRole('button', { name: 'shuffle' }).click()
  await expect(page.locator('[data-migration-case="TRANSITION_GROUP_ROOT"]')).toContainText('gamma')

  await page.getByRole('button', { name: 'toggle text' }).click()
  await expect(page.locator('[data-migration-case="TRANSITION_CLASS_RENAME"] p')).toBeHidden()

  await page.getByRole('button', { name: 'toggle modal' }).click()
  await expect(page.locator('[data-migration-case="TRANSITION_AS_ROOT"]')).toBeHidden()

  await expect(page.locator('[data-migration-case="PLAIN_TEMPLATE_ELEMENT"]')).toContainText(
    'plain template as transparent content'
  )
  await expect(page.locator('[data-migration-case="GLOBAL_EXTEND_AND_PROPS_DATA"]')).toContainText(
    'Vue.extend + propsData'
  )
  await expect(page.locator('[data-migration-case="INSTANCE_DESTROY"]')).toBeVisible()
  await expect(page.getByText('Vue.compile full-build fixture')).toBeVisible()

  await assertNoRuntimeProblems(diagnostics)
})
