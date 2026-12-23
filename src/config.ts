export const SITE = {
  title: "Documentation",
  description: "Documentation for Svelte Form Builder, a no-code drag-and-drop form builder for Svelte.",
  defaultLanguage: "en_US",
};

export const OPEN_GRAPH = {
  image: {
    src: "/default-og-image.png",
    alt: "Svelte Form Builder documentation",
  },
  twitter: "",
};

// This is the type of the frontmatter you put in the docs markdown files.
export type Frontmatter = {
  title: string;
  description: string;
  layout: string;
  image?: { src: string; alt: string };
  dir?: "ltr" | "rtl";
  ogLocale?: string;
  lang?: string;
};

export const KNOWN_LANGUAGES = {
  English: "en",
} as const;
export const KNOWN_LANGUAGE_CODES = Object.values(KNOWN_LANGUAGES);

export const GITHUB_EDIT_URL = `https://github.com/PragmaticEngineering/svelte-form-builder-docs/tree/master`;

export const COMMUNITY_INVITE_URL = `https://astro.build/chat`;

// See "Algolia" section of the README for more information.
export const ALGOLIA = {
  indexName: "XXXXXXXXXX",
  appId: "XXXXXXXXXX",
  apiKey: "XXXXXXXXXX",
};

export type Sidebar = Record<typeof KNOWN_LANGUAGE_CODES[number], Record<string, { text: string; link: string }[]>>;
export const SIDEBAR: Sidebar = {
  en: {
    Introduction: [
      { text: "Introduction", link: "en/intro/docs" },
      { text: "Installation", link: "en/intro/install" },
      { text: "Terminology", link: "en/intro/terminology" },
    ],
    Options: [
      { text: "activeTabOrderValue", link: "en/options/activeTabOrderValue" },
      { text: "allowHtmlLabels", link: "en/options/allowHtmlLabels" },
      { text: "builderAPIEvents", link: "en/options/builderAPIEvents" },
      { text: "componentOptions", link: "en/options/componentOptions" },
      { text: "componentSelectionOptions", link: "en/options/componentSelectionOptions" },
      { text: "conditionActionHandlers", link: "en/options/conditionActionHandlers" },
      { text: "conditions", link: "en/options/conditions" },
      { text: "confirmRemoveField", link: "en/options/confirmRemoveField" },
      { text: "confirmRemoveTab", link: "en/options/confirmRemoveTab" },
      { text: "cssVariables", link: "en/options/cssVariables" },
      { text: "customBuildTools", link: "en/options/customBuildTools" },
      { text: "customClass", link: "en/options/customClass" },
      { text: "customCss", link: "en/options/customCss" },
      { text: "customRenderTools", link: "en/options/customRenderTools" },
      { text: "disableCategories", link: "en/options/disableCategories" },
      { text: "disableComponents", link: "en/options/disableComponents" },
      { text: "disabledBuildTools", link: "en/options/disabledBuildTools" },
      { text: "disabledConditionActions", link: "en/options/disabledConditionActions" },
      { text: "disabledHtmlAttributes", link: "en/options/disabledHtmlAttributes" },
      { text: "disableDragNDropComponents", link: "en/options/disableDragNDropComponents" },
      { text: "disableDragNDropComponentSelection", link: "en/options/disableDragNDropComponentSelection" },
      { text: "disableDragNDropTabs", link: "en/options/disableDragNDropTabs" },
      { text: "disabledRenderTools", link: "en/options/disabledRenderTools" },
      { text: "disabledViews", link: "en/options/disabledViews" },
      { text: "editOnAdd", link: "en/options/editOnAdd" },
      { text: "enableTabs", link: "en/options/enableTabs" },
      { text: "fieldPresets", link: "en/options/fieldPresets" },
      { text: "fileUploadHandler", link: "en/options/fileUploadHandler" },
      { text: "formDefinition", link: "en/options/formDefinition" },
      { text: "onSubmit", link: "en/options/onSubmit" },
      { text: "showLabelMaxWidth", link: "en/options/showLabelMaxWidth" },
      { text: "showLabelStyle", link: "en/options/showLabelStyle" },
      { text: "styling", link: "en/options/styling" },
      { text: "tabDataAttributes", link: "en/options/tabDataAttributes" },
      { text: "theme", link: "en/options/theme" },
      { text: "toastOptions", link: "en/options/toastOptions" },
      { text: "validatePages", link: "en/options/validatePages" },
      { text: "view", link: "en/options/view" },
    ],
    Form: [
      { text: "Tabs", link: "en/form/tabs" },
      { text: "Form Stage", link: "en/form/form-stage" },
      { text: "Mobile and Touch", link: "en/form/mobile" },
    ],
    "Standard Components": [
      { text: "Audio", link: "en/components/standard/Audio" },
      { text: "Button", link: "en/components/standard/Button" },
      { text: "Canvas", link: "en/components/standard/Canvas" },
      { text: "Checkbox Group", link: "en/components/standard/Checkbox Group" },
      { text: "Color", link: "en/components/standard/Color" },
      { text: "DateTime", link: "en/components/standard/DateTime" },
      { text: "Date", link: "en/components/standard/Date" },
      { text: "Divider", link: "en/components/standard/Divider" },
      { text: "File Upload", link: "en/components/standard/File Upload" },
      { text: "Header", link: "en/components/standard/Header" },
      { text: "Hidden", link: "en/components/standard/Hidden" },
      { text: "Link", link: "en/components/standard/Link" },
      { text: "Meter", link: "en/components/standard/Meter" },
      { text: "Month", link: "en/components/standard/Month" },
      { text: "Number", link: "en/components/standard/Number" },
      { text: "Paragraph", link: "en/components/standard/Paragraph" },
      { text: "Password", link: "en/components/standard/Password" },
      { text: "Picture", link: "en/components/standard/Picture" },
      { text: "Progress", link: "en/components/standard/Progress" },
      { text: "Radio Group", link: "en/components/standard/Radio Group" },
      { text: "Range", link: "en/components/standard/Range" },
      { text: "Section", link: "en/components/standard/Section" },
      { text: "Select", link: "en/components/standard/Select" },
      { text: "Stars", link: "en/components/standard/Stars" },
      { text: "Text", link: "en/components/standard/Text" },
      { text: "Text Area", link: "en/components/standard/Text Area" },
      { text: "Time", link: "en/components/standard/Time" },
      { text: "Video", link: "en/components/standard/Video" },
      { text: "Week", link: "en/components/standard/Week" },
    ],
    "Advanced Components": [
      { text: "AutoComplete", link: "en/components/advanced/AutoComplete" },
      { text: "Matrix", link: "en/components/advanced/Matrix" },
      { text: "Rich Text", link: "en/components/advanced/Rich-Text" },
      { text: "Signature", link: "en/components/advanced/Signature" },
      { text: "Table", link: "en/components/advanced/Table" },
    ],
    "Custom Components": [
      { text: "Custom Components", link: "en/components/custom-components/custom-components" },
      { text: "Custom Definition Validation", link: "en/components/custom-components/definition-validation" },
      { text: "Custom Definition Serialization", link: "en/components/custom-components/definition-serialization" },
      { text: "Custom User Input Validation", link: "en/components/custom-components/user-input-validation" },
      { text: "Custom User Input Serialization", link: "en/components/custom-components/user-input-serialization" },
      { text: "Custom Reset", link: "en/components/custom-components/custom-reset" },
      { text: "Field Groups", link: "en/components/custom-components/field-groups" },
    ],
    "Property Panel": [
      { text: "Help", link: "en/property-panel/help" },
      { text: "Choices", link: "en/property-panel/choices" },
      { text: "Style", link: "en/property-panel/style" },
      { text: "Dynamic HTML Attributes", link: "en/property-panel/htmlAttributes" },
      { text: "Dynamic Data Attributes", link: "en/property-panel/dataAttributes" },
    ],
    "Component Selection": [
      { text: "Categories", link: "en/component-selection/categories" },
      { text: "Filter/Keywords", link: "en/component-selection/keywords" },
      { text: "Starred", link: "en/component-selection/starred" },
      { text: "Presets", link: "en/component-selection/presets" },
      { text: "Menu Tools", link: "en/component-selection/menu" },
    ],
    Tools: [
      { text: "Build Tools", link: "en/tools/build-tools" },
      { text: "Preview Tools", link: "en/tools/preview-tools" },
    ],
    Conditions: [{ text: "Conditions", link: "en/conditions/intro" }],
    "Condition Terms": [
      { text: "Equals", link: "en/conditions/terms/equals" },
      { text: "Not Equals", link: "en/conditions/terms/not-equals" },
      { text: "Contains", link: "en/conditions/terms/contains" },
      { text: "Doesn't Contain", link: "en/conditions/terms/not-contains" },
      { text: "Starts With", link: "en/conditions/terms/starts-with" },
      { text: "Doesn't Start With", link: "en/conditions/terms/not-starts-with" },
      { text: "Ends With", link: "en/conditions/terms/ends-with" },
      { text: "Doesn't End With", link: "en/conditions/terms/not-ends-with" },
      { text: "Before", link: "en/conditions/terms/before" },
      { text: "After", link: "en/conditions/terms/after" },
      { text: "Less Than", link: "en/conditions/terms/less-than" },
      { text: "Greater Than", link: "en/conditions/terms/greater-than" },
      { text: "Is Filled", link: "en/conditions/terms/is-filled" },
      { text: "Is Empty", link: "en/conditions/terms/is-empty" },
    ],
    "Condition Actions": [
      { text: "Show", link: "en/conditions/actions/show" },
      { text: "Hide", link: "en/conditions/actions/hide" },
      { text: "Require", link: "en/conditions/actions/require" },
      { text: "Un-Require", link: "en/conditions/actions/un-require" },
      { text: "Enable", link: "en/conditions/actions/enable" },
      { text: "Disable", link: "en/conditions/actions/disable" },
      { text: "Show Tab", link: "en/conditions/actions/show-tab" },
      { text: "Hide Tab", link: "en/conditions/actions/hide-tab" },
      { text: "Activate Tab", link: "en/conditions/actions/activate-tab" },
      { text: "Skip To Field", link: "en/conditions/actions/skip-to-field" },
      { text: "Show Message", link: "en/conditions/actions/show-message" },
      { text: "Clear", link: "en/conditions/actions/clear" },
      { text: "Copy", link: "en/conditions/actions/copy" },
      { text: "Calculation", link: "en/conditions/actions/calculation" },
      { text: "Custom Function", link: "en/conditions/actions/custom-function" },
      { text: "Redirect", link: "en/conditions/actions/redirect" },
      { text: "Focus Field", link: "en/conditions/actions/focus-field" },
      { text: "Send Webhook", link: "en/conditions/actions/webhook" },
      { text: "Show Result Screen", link: "en/conditions/actions/show-result" },
    ],
    API: [
      { text: "Definition Validation", link: "en/api/definition-validation" },
      { text: "Condition Evaluator", link: "en/api/condition-evaluator" },
      { text: "Condition Enums", link: "en/api/condition-enums" },
      { text: "Conditions Behavior Contract", link: "en/api/conditions-contract" },
    ],
    Licensing: [
      { text: "MIT", link: "en/license/mit" },
      { text: "Third Party Notices", link: "en/license/notices" },
    ],

    "": [],
  },
};
