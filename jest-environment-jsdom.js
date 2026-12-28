// jest-environment-jsdom pins jsdom 26 (parse5 7, CVE-2026-133245).
// This is the same environment, using the jsdom version from package.json.
const jsdom = require('jsdom')
const { default: BaseEnvironment } = require('@jest/environment-jsdom-abstract')

module.exports = class JSDOMEnvironment extends BaseEnvironment {
  constructor(config, context) {
    super(config, context, jsdom)
  }
}
