import { CosmosClient } from '@azure/cosmos'
import { Agent } from 'https'

void main()

async function main() {
    const client = new CosmosClient({
        endpoint: 'https://localhost:8081',
        key: 'C2y6yDjf5/R+ob0N8A7Cgv30VRDJIWEHLM+4QDU5DE2nQ9nDuVTqobD4b8mGGyPMbIZnqyMsEcaGQy67XIw/Jw==',

        // Ignore HTTPS errors
        agent: new Agent({
            rejectUnauthorized: false,
        })
    })

    await client.databases.createIfNotExists({ id: 'db' })
    await client.database('db').containers.createIfNotExists({ id: 'container' })

    const container = client.database('db').container('container')

    // Expected:
    //
    // Exception with error message saying that ID is invalid, and
    // stack trace that *includes* main() and Items.create() to find where
    // the error originated

    // Actual:
    //
    // node:internal/process/promises:389
    //       new UnhandledPromiseRejection(reason);
    //       ^
    //
    // UnhandledPromiseRejection: This error originated either by throwing inside of an async function without a catch block, or by rejecting a promise which was not handled with .catch(). The promise rejected with the reason "#<Object>".
    //     at throwUnhandledRejectionsMode (node:internal/process/promises:389:7)
    //     at processPromiseRejections (node:internal/process/promises:470:17)
    //     at process.processTicksAndRejections (node:internal/process/task_queues:96:32) {
    //   code: 'ERR_UNHANDLED_REJECTION'
    // }

    await container.items.create({
        id: '#invalid'
    })

    /* The same issue with upsert() */
    // await container.items.upsert({
    //     id: '#invalid'
    // })

    /* 
     * The same issue with replace(), although I am not sure it is even valid to
     * pass another ID here
     */

    // await container.items.create({
    //     id: 'good'
    // })

    // await container.item('good').replace({
    //     id: '#bad'
    // })
}
