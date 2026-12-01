import type { SuperAgentRequest } from 'superagent'

import { stubFor } from '../../wiremock'

export default {
  stubComponents: ({ userName = 'J. Smith' }: { userName?: string } = {}): SuperAgentRequest =>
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
            html: `<header class="hmpps-header"><div>Header</div><nav aria-label="Account navigation"><span data-qa="header-user-name">${userName}</span> <a data-qa="signOut" href="/sign-out">Sign out</a></nav></header>`,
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
