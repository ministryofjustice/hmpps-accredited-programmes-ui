import type { SuperAgentRequest } from 'superagent'

import { stubFor } from '../../wiremock'

export default {
  stubComponents: (): SuperAgentRequest =>
    stubFor({
      request: {
        method: 'GET',
        url: '/components',
        queryParameters: {
          component: { equalTo: 'header' },
          library: { contains: '8.' },
        },
      },
      response: {
        headers: { 'Content-Type': 'application/json;charset=UTF-8' },
        jsonBody: {
          header: {
            html: '<header class="hmpps-header"><div>Header</div></header>',
            css: [],
            javascript: [],
          },
          footer: {
            html: '<footer class="hmpps-footer"><div>Footer</div></footer>',
            css: [],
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
