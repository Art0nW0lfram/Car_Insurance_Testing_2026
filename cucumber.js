module.exports = {
  default: {
    paths: ['tests/bdd/features/**/*.feature'],
    requireModule: ['ts-node/register'],
    require: ['tests/bdd/support/**/*.ts', 'tests/bdd/step-definitions/**/*.ts'],
    format: ['progress'],
    publishQuiet: true,
  },
};
