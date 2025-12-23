// .stylelintrc.cjs
const propertyGroups = require("stylelint-config-recess-order/groups").default;
const orderedGroups = propertyGroups.map((group) => ({
  ...group,
  emptyLineBefore: "always",
  noEmptyLineBetween: true,
}));

module.exports = {
  extends: ["stylelint-config-standard", "stylelint-config-recess-order"],
  plugins: ["stylelint-order"],
  rules: {
    /* CSS Modules syntax */
    "selector-pseudo-class-no-unknown": [
      true,
      {
        ignorePseudoClasses: ["local", "global"],
      },
    ],

    "order/properties-order": orderedGroups,

    "property-no-unknown": [
      true,
      {
        ignoreProperties: ["composes"],
      },
    ],

    /* Reasonable overrides for modules */
    "no-descending-specificity": null,
  },
  ignoreFiles: ["**/*.js", "**/*.ts", "dist/**"],
};
