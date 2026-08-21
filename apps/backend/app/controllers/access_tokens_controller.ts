import type { HttpContext } from '@adonisjs/core/http'
import bcrypt from 'bcryptjs'
import User from '#models/user'

export default class AccessTokensController {
  async store({ request, response }: HttpContext) {
    const msisdn = request.input('msisdn')
    const pin = request.input('pin')

    if (!msisdn || !pin) {
      return response.badRequest({
        message: 'msisdn et pin sont requis',
      })
    }

    const user = await User.findBy('msisdn', msisdn)

    console.log('User found:', user)

    if (!user) {
      return response.unauthorized({
        message: 'Numéro introuvable',
      })
    }

    console.log('Entered PIN:', pin)
    console.log('Stored hash:', user.pinHash)

    const matched = await bcrypt.compare(pin, user.pinHash)

    if (!matched) {
      return response.unauthorized({
        message: 'PIN invalide',
      })
    }

    return response.ok({
      message: 'Connexion réussie',
      user: {
        id: user.id,
        orangeId: user.orangeId,
        firstName: user.firstName,
        lastName: user.lastName,
        gender: user.gender,
        msisdn: user.msisdn,
        currencyPrimary: user.currencyPrimary,
        currentBalance: user.currentBalance,
        accountStatus: user.accountStatus,
        finaiActivated: user.finaiActivated,
      },
    })
  }
}