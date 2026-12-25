import { ast, defineRule, registerDiagnostic } from '@biomejs/runtime/plugin'

export default defineRule({
  query: ast('JS_MODULE'),
  run: (node) => registerDiagnostic(node, 'error', 'one'),
})
