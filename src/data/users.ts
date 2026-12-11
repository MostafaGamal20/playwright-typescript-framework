/**
 * Public demo accounts published by the demo sites themselves.
 * Nothing here is a real credential: keep it that way.
 */
export const DEMO_USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  invalid: { username: 'standard_user', password: 'wrong_password' }
} as const;

export const PRODUCTS = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light'
} as const;
