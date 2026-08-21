import { BaseModel, column } from '@adonisjs/lucid/orm'
import { DateTime } from 'luxon'

export default class User extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare orangeId: string

  @column()
  declare firstName: string

  @column()
  declare lastName: string

  @column()
  declare gender: string

  @column()
  declare msisdn: string

  @column()
  declare msisdnHash: string

  @column({ serializeAs: null })
  declare pinHash: string

  @column()
  declare currencyPrimary: string

  @column()
  declare currentBalance: {
    USD: number
    CDF: number
  }

  @column()
  declare accountStatus: string

  @column()
  declare finaiActivated: boolean

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null
}