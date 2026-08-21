import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.string('orange_id', 100).notNullable().unique()
      table.string('first_name', 100).notNullable()
      table.string('last_name', 100).notNullable()
      table.string('gender', 10).notNullable()

      table.string('msisdn', 20).notNullable().unique()
      table.string('msisdn_hash', 64).notNullable().unique()
      table.string('pin_hash', 255).notNullable()

      table.string('currency_primary', 10).notNullable()

      table.json('current_balance').notNullable()

      table.string('account_status', 20).notNullable()
      table.boolean('finai_activated').notNullable().defaultTo(false)

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}