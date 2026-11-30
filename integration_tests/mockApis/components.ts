import type { SuperAgentRequest } from 'superagent'

import { stubFor } from '../../wiremock'

export default {
  stubComponents: (): SuperAgentRequest =>
    stubFor({
      request: {
        method: 'GET',
        queryParameters: {
          component: { equalTo: 'header' },
          library: { contains: '8.' },
        },
        urlPath: '/components',
      },
      response: {
        headers: { 'Content-Type': 'application/json;charset=UTF-8' },
        jsonBody: {
          footer: {
            css: [],
            html: '<footer class="hmpps-footer"><div>Footer</div></footer>',
            javascript: [],
          },
          header: {
            css: [],
            html: '<header class="hmpps-header"><div>Header</div></header>',
            javascript: [],
          },
          meta: {
            cspDirectives: {},
            sharedData: {},
          },
        },
        status: 200,
      },
    }),
}
