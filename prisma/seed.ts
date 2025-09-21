import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const acme = await prisma.customer.create({
    data: { name: 'ACME Homes', primaryEmail: 'owner@acme.test', phones: ['+1 555 0100'] }
  })

  await prisma.lead.createMany({
    data: [
      { source: 'WEBFORM', summary: 'Leaky faucet at Elm St', fromEmail: 'jane@acme.test', status: 'NEW', customerId: acme.id },
      { source: 'CALL', summary: 'Door won’t close right', fromPhone: '+1 555 0199', status: 'QUALIFIED', customerId: acme.id },
      { source: 'EMAIL', summary: 'Estimate request: drywall patch', fromEmail: 'bob@example.com', status: 'NEW' }
    ]
  })
}

main().then(async () => {
  await prisma.$disconnect()
}).catch(async (e) => {
  console.error(e)
  await prisma.$disconnect()
  process.exit(1)
})
