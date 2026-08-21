import router from '@adonisjs/core/services/router'
import NewAccountController from '#controllers/new_account_controller'
import AccessTokensController from '#controllers/access_tokens_controller'

router.group(() => {
  router.group(() => {
    router.post('signup', [NewAccountController, 'store'])
    router.post('login', [AccessTokensController, 'store'])
  })
    .prefix('auth')
    .as('auth')
})