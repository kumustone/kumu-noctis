export default (syntax) => {
   // Deep copy syntax to add space-vim-dark font styles without affecting other themes
   const tokenColors = JSON.parse(JSON.stringify(syntax));
   tokenColors.forEach(token => {
      if (token.name === 'FUNCTION') {
         token.settings.fontStyle = 'bold';
      }
   });
   // Remove bold from punctuation scopes (Vim does not bold these)
   const boldToken = tokenColors.find(t => t.name === 'BOLD');
   if (boldToken) {
      boldToken.scope = boldToken.scope.filter(s =>
         !s.includes('punctuation') &&
         !s.includes('parameter') &&
         !s.includes('meta.function.parameters')
      );
   }
   // Remove 'variable' base scope and parameter scopes from VARIABLE.
   // The 'variable' scope prefix-matches all variable.* scopes including parameters,
   // causing parameters to flash red before semantic highlighting loads.
   const variableToken = tokenColors.find(t => t.name === 'VARIABLE');
   if (variableToken) {
      variableToken.scope = variableToken.scope.filter(s =>
         s !== 'variable' && !s.includes('parameter')
      );
   }
   // Force function parameters to default foreground (matches Vim behavior)
   tokenColors.push({
      name: 'PARAMETER',
      scope: [
         'variable.parameter',
         'entity.name.variable.parameter',
         'meta.function.parameters variable.other',
         'parameter.variable.function'
      ],
      settings: {
         foreground: '#b2b2b2',
         fontStyle: ''
      }
   });

   return {
   name: 'Noctis Space Dark',
   type: 'dark',
   semanticHighlighting: true,
   colors: {
      // ---------------------------
      // Editor Base Colors
      // ---------------------------
      'selection.background': '#4a406080',
      descriptionForeground: '#7a7a85',
      errorForeground: '#e0211d',
      'widget.shadow': '#00000055',
      'editor.background': '#292b2e',
      'editor.foreground': '#b2b2b2',
      'editorLineNumber.foreground': '#5a5a65',
      'editorLineNumber.activeForeground': '#4f97d7',
      'editorCursor.foreground': '#d0d0d8',
      // ---------------------------
      // Badge
      // ---------------------------
      'badge.background': '#4f97d7',
      'badge.foreground': '#1e1f24',
      // ---------------------------
      // Activity Bar
      // ---------------------------
      'activityBar.background': '#232429',
      'activityBar.dropBackground': '#7a7a8565',
      'activityBar.foreground': '#4f97d7',
      'activityBar.inactiveForeground': '#4f97d777',
      'activityBar.border': '#1a1b20',
      'activityBarBadge.background': '#ce537a',
      'activityBarBadge.foreground': '#c6c6c6',
      'activityBar.activeBackground': '#4f97d733',
      'activityBar.activeBorder': '#4f97d7',
      // ---------------------------
      // Sidebar
      // ---------------------------
      'sideBar.background': '#212226',
      'sideBar.foreground': '#9a9aa5',
      'sideBar.border': '#1a1b20',
      'sideBar.dropBackground': '#212226',
      'sideBarTitle.foreground': '#9a9aa5',
      'sideBarSectionHeader.background': '#2a2b32',
      'sideBarSectionHeader.foreground': '#9a9aa5',
      'sideBarSectionHeader.border': '#1a1b20',
      // ---------------------------
      // Status Bar
      // ---------------------------
      'statusBar.background': '#1e1f24',
      'statusBar.foreground': '#4f97d7',
      'statusBar.border': '#1a1b20',
      'statusBar.debuggingBackground': '#1e1f24',
      'statusBar.debuggingForeground': '#ce537a50',
      'statusBar.debuggingBorder': '#ce537aaf',
      'statusBar.noFolderForeground': '#7a7a85',
      'statusBar.noFolderBackground': '#1e1f24',
      'statusBar.noFolderBorder': '#1e1f24',
      'statusBarItem.activeBackground': '#4f97d745',
      'statusBarItem.hoverBackground': '#2a2b32',
      'statusBarItem.prominentBackground': '#18191e',
      'statusBarItem.prominentHoverBackground': '#25262c',
      // ---------------------------
      // Button
      // ---------------------------
      'button.background': '#5a6a70',
      'button.foreground': '#c6c6c6',
      'button.hoverBackground': '#3aabb5',
      // ---------------------------
      // Dropdown
      // ---------------------------
      'dropdown.background': '#2a2b32',
      'dropdown.border': '#2a2b32',
      'dropdown.foreground': '#9a9aa5',
      // ---------------------------
      // Editor Marker Navigation
      // ---------------------------
      'editorMarkerNavigation.background': '#3a355029',
      'editorMarkerNavigationError.background': '#e0211d',
      'editorMarkerNavigationWarning.background': '#d19a66',
      // ---------------------------
      // Errors and warnings
      // ---------------------------
      'editorError.border': '#292b2e',
      'editorError.foreground': '#e0211d',
      'editorWarning.border': '#292b2e',
      'editorWarning.foreground': '#d19a66',
      'editorInfo.border': '#292b2e',
      'editorInfo.foreground': '#4f97d7',
      'editorHint.border': '#20af8100',
      'editorHint.foreground': '#20af81',
      // ---------------------------
      // Editor Groups and Tabs
      // ---------------------------
      'editorGroup.emptyBackground': '#4a4a5533',
      'editorGroup.border': '#1a1b20',
      'editorGroup.dropBackground': '#4a4a5533',
      // ---------------------------
      // Editor Group Header
      // ---------------------------
      'editorGroupHeader.noTabsBackground': '#2a2b32',
      'editorGroupHeader.tabsBackground': '#2a2b32',
      'editorGroupHeader.tabsBorder': '#2a2b32',
      // ---------------------------
      // Editor Tabs
      // ---------------------------
      'tab.activeBackground': '#292b2e',
      'tab.unfocusedActiveBackground': '#25262c',
      'tab.activeForeground': '#4f97d7',
      'tab.border': '#1a1b20',
      'tab.inactiveBackground': '#2a2b32',
      'tab.inactiveForeground': '#7a7a85',
      'tab.unfocusedActiveForeground': '#7a7a85',
      'tab.unfocusedInactiveForeground': '#7a7a85',
      'tab.activeBorderTop': '#4f97d7',
      'tab.activeModifiedBorder': '#20af81',
      'tab.activeBorder': '#292b2e',
      'tab.unfocusedActiveBorder': '#292b2e',
      'tab.unfocusedHoverBackground': '#4f97d721',
      // ---------------------------
      // Text Colors
      // ---------------------------
      'textBlockQuote.background': '#212226',
      'textBlockQuote.border': '#b888e2',
      'textCodeBlock.background': '#212226',
      'textLink.activeForeground': '#4f97d7',
      'textLink.foreground': '#4f97d7',
      'textPreformat.foreground': '#d19a66',
      'textSeparator.foreground': '#212226',
      // ---------------------------
      // Welcome Page
      // ---------------------------
      'walkThrough.embeddedEditorBackground': '#212226',
      'welcomePage.buttonBackground': '#212226',
      'welcomePage.buttonHoverBackground': '#2a2b32',
      // ---------------------------
      // Input Control
      // ---------------------------
      'input.background': '#292b2e',
      'input.border': '#2a2b32',
      'input.foreground': '#d0d0d8',
      'input.placeholderForeground': '#7a7a85',
      'inputOption.activeBorder': '#4f97d7',
      'inputValidation.errorForeground': '#e0211d',
      'inputValidation.errorBackground': '#502020ee',
      'inputValidation.errorBorder': '#703030',
      'inputValidation.infoForeground': '#4f97d7',
      'inputValidation.infoBackground': '#203850ee',
      'inputValidation.infoBorder': '#3a6090',
      'inputValidation.warningForeground': '#d19a66',
      'inputValidation.warningBackground': '#504030cc',
      'inputValidation.warningBorder': '#806040',
      // ---------------------------
      // Editor Widgets
      // ---------------------------
      'editorWidget.background': '#2a2b32',
      'editorWidget.border': '#1a1b20',
      'editorHoverWidget.background': '#2a2b32',
      'editorHoverWidget.border': '#1a1b20',
      'editorSuggestWidget.background': '#2a2b32',
      'editorSuggestWidget.border': '#1a1b20',
      'editorSuggestWidget.foreground': '#9a9aa5',
      'editorSuggestWidget.highlightForeground': '#4f97d7',
      'editorSuggestWidget.selectedBackground': '#3a4060',
      // ---------------------------
      // Gutter
      // ---------------------------
      'editorGutter.background': '#292b2e',
      'editorGutter.addedBackground': '#20af81',
      'editorGutter.deletedBackground': '#e0211d',
      'editorGutter.modifiedBackground': '#d1951d',
      // ---------------------------
      // Selection Colors
      // ---------------------------
      'editor.selectionBackground': '#4a406044',
      'editor.selectionHighlightBackground': '#5a508044',
      'editor.inactiveSelectionBackground': '#3a355055',
      'editor.wordHighlightStrongBackground': '#b888e233',
      'editor.wordHighlightBackground': '#d19a6633',
      'editor.findMatchBackground': '#20af8111',
      'editor.findMatchHighlightBackground': '#3a406079',
      'editor.findRangeHighlightBackground': '#20af8133',
      'editor.hoverHighlightBackground': '#4f97d73f',
      'editor.lineHighlightBackground': '#212026',
      'editor.lineHighlightBorder': '#212026',
      'editor.rangeHighlightBackground': '#34323ea1',
      'editorLink.activeForeground': '#4f97d7',
      'editorWhitespace.foreground': '#ffffff18',
      'editorIndentGuide.background': '#3a3a45',
      'editorIndentGuide.activeBackground': '#4a4a60',
      'editorBracketMatch.background': '#4f97d722',
      'editorBracketMatch.border': '#4f97d7',
      'editorRuler.foreground': '#3a3a45',
      // ---------------------------
      // Code Lens
      // ---------------------------
      'editorCodeLens.foreground': '#5a5a68',
      // ---------------------------
      // Integrated Terminal Colors
      // ---------------------------
      'terminal.ansiBlack': '#1E2022',
      'terminal.ansiRed': '#e0211d',
      'terminal.ansiGreen': '#20af81',
      'terminal.ansiYellow': '#d19a66',
      'terminal.ansiBlue': '#4f97d7',
      'terminal.ansiMagenta': '#bc6ec5',
      'terminal.ansiCyan': '#3aabb5',
      'terminal.ansiWhite': '#b2b2b2',
      'terminal.ansiBrightBlack': '#5a5a65',
      'terminal.ansiBrightRed': '#ff4444',
      'terminal.ansiBrightGreen': '#49e9a6',
      'terminal.ansiBrightYellow': '#e4b781',
      'terminal.ansiBrightBlue': '#74BAAC',
      'terminal.ansiBrightMagenta': '#E697E6',
      'terminal.ansiBrightCyan': '#49d6e9',
      'terminal.ansiBrightWhite': '#d0d0d8',
      'terminal.background': '#25262c',
      'terminal.foreground': '#b2b2b2',
      'terminalCursor.background': '#25262c',
      'terminalCursor.foreground': '#b2b2b2',
      // ---------------------------
      // Merge Conflicts
      // ---------------------------
      'merge.border': '#292b2e00',
      'merge.currentContentBackground': '#4f97d722',
      'merge.currentHeaderBackground': '#4f97d744',
      'merge.incomingContentBackground': '#b888e222',
      'merge.incomingHeaderBackground': '#b888e244',
      'merge.commonContentBackground': '#d19a6622',
      'merge.commonHeaderBackground': '#d19a6644',
      'editorOverviewRuler.currentContentForeground': '#4f97d744',
      'editorOverviewRuler.incomingContentForeground': '#b888e244',
      'editorOverviewRuler.commonContentForeground': '#d19a6644',
      'editorOverviewRuler.border': '#292b2e',
      // ---------------------------
      // Notification Colors
      // ---------------------------
      'notificationCenter.border': '#2a2b32',
      'notificationCenterHeader.foreground': '#9a9aa5',
      'notificationCenterHeader.background': '#2a2b32',
      'notificationToast.border': '#2a2b32',
      'notifications.foreground': '#d0d0d8',
      'notifications.background': '#2a2b32',
      'notifications.border': '#2a2b32',
      'notificationLink.foreground': '#9a9aa5',
      // ---------------------------
      // Diff
      // ---------------------------
      'diffEditor.insertedTextBackground': '#20886827',
      'diffEditor.removedTextBackground': '#e0211d41',
      // ---------------------------
      // Debug
      // ---------------------------
      'debugToolBar.background': '#212226',
      'debugExceptionWidget.background': '#212226',
      'debugExceptionWidget.border': '#b888e2',
      // ---------------------------
      // Extensions
      // ---------------------------
      'extensionButton.prominentBackground': '#5a6a70',
      'extensionButton.prominentForeground': '#c6c6c6',
      'extensionButton.prominentHoverBackground': '#3aabb5',
      focusBorder: '#4f97d7',
      foreground: '#b2b2b2',
      disabledForeground: '#5a5a65',
      // ---------------------------
      // Panel
      // ---------------------------
      'panel.background': '#1c1d22',
      'panel.border': '#2a2b32',
      'panelTitle.activeBorder': '#4f97d7',
      'panelTitle.activeForeground': '#4f97d7',
      'panelTitle.inactiveForeground': '#7a7a85',
      // ---------------------------
      // Peek View Colors
      // ---------------------------
      'peekView.border': '#4f97d7',
      'peekViewEditor.background': '#1e1f24',
      'peekViewEditor.matchHighlightBackground': '#3a406079',
      'peekViewEditor.matchHighlightBorder': '#3a4060cc',
      'peekViewEditorGutter.background': '#1e1f24',
      'peekViewResult.background': '#212226',
      'peekViewResult.fileForeground': '#d19a66',
      'peekViewResult.lineForeground': '#9a9aa5',
      'peekViewResult.matchHighlightBackground': '#2a2b32',
      'peekViewResult.selectionBackground': '#2a2b32',
      'peekViewResult.selectionForeground': '#9a9aa5',
      'peekViewTitle.background': '#212226',
      'peekViewTitleDescription.foreground': '#9a9aa5',
      'peekViewTitleLabel.foreground': '#d19a66',
      // ---------------------------
      // Progress Bar
      // ---------------------------
      'progressBar.background': '#4f97d7',
      // ---------------------------
      // Scroll Bar
      // ---------------------------
      'scrollbar.shadow': '#00000044',
      'scrollbarSlider.activeBackground': '#4f97d7ad',
      'scrollbarSlider.background': '#4a4a555b',
      'scrollbarSlider.hoverBackground': '#4f97d799',
      // ---------------------------
      // Git status colors in File Explorer
      // ---------------------------
      'gitDecoration.addedResourceForeground': '#20af81',
      'gitDecoration.modifiedResourceForeground': '#d19a66',
      'gitDecoration.deletedResourceForeground': '#e0211d',
      'gitDecoration.untrackedResourceForeground': '#4f97d7',
      'gitDecoration.ignoredResourceForeground': '#5a6a70',
      'gitDecoration.conflictingResourceForeground': '#d19a66',
      // ---------------------------
      // Quick Picker
      // ---------------------------
      'pickerGroup.border': '#2a2b32',
      'pickerGroup.foreground': '#4f97d7',
      // ---------------------------
      // Lists and Trees
      // ---------------------------
      'list.activeSelectionBackground': '#3a4060',
      'list.activeSelectionForeground': '#c6c6c6',
      'list.dropBackground': '#3a3550',
      'list.focusBackground': '#3a3550',
      'list.focusForeground': '#c6c6c6',
      'list.highlightForeground': '#4f97d7',
      'list.hoverBackground': '#34323e',
      'list.hoverForeground': '#c6c6c6',
      'list.inactiveFocusBackground': '#2a2b32',
      'list.inactiveSelectionBackground': '#2a2b35',
      'list.inactiveSelectionForeground': '#b2b2b2',
      'list.errorForeground': '#e0211d',
      'list.warningForeground': '#d19a66',
      'listFilterWidget.background': '#3a3550',
      'listFilterWidget.outline': '#20af81',
      'listFilterWidget.noMatchesOutline': '#e0211d',
      'tree.indentGuidesStroke': '#4a4a55',

      // ---------------------------
      // Settings Editor Colors
      // ---------------------------
      'settings.headerForeground': '#b2b2b2',
      'settings.modifiedItemIndicator': '#20af81',
      'settings.dropdownListBorder': '#2a2b3288',
      'settings.dropdownBackground': '#2a2b32',
      'settings.dropdownForeground': '#4f97d7',
      'settings.dropdownBorder': '#2a2b32',
      'settings.checkboxBackground': '#2a2b32',
      'settings.checkboxForeground': '#4f97d7',
      'settings.checkboxBorder': '#2a2b32',
      'settings.textInputBackground': '#2a2b32',
      'settings.textInputForeground': '#4f97d7',
      'settings.textInputBorder': '#2a2b32',
      'settings.numberInputBackground': '#212226',
      'settings.numberInputForeground': '#E697E6',
      'settings.numberInputBorder': '#212226',
      // ---------------------------
      // Breadcrumbs
      // ---------------------------
      'breadcrumb.foreground': '#7a7a85',
      'breadcrumb.background': '#292b2e',
      'breadcrumb.focusForeground': '#4f97d7',
      'breadcrumb.activeSelectionForeground': '#c6c6c6',
      'breadcrumbPicker.background': '#2a2b32',
      // ---------------------------
      // Title bar
      // ---------------------------
      'titleBar.activeBackground': '#1e1f24',
      'titleBar.activeForeground': '#b2b2b2',
      'titleBar.inactiveBackground': '#1e1f24',
      'titleBar.inactiveForeground': '#7a7a85',
      // ---------------------------
      // Custom title bar and menus
      // ---------------------------
      'menu.background': '#2a2b32',
      'menu.foreground': '#9a9aa5',
      'menu.selectionBackground': '#34323e',
      'menu.selectionForeground': '#4f97d7',
      'menu.selectionBorder': '#34323e',
      'menu.separatorBackground': '#4f97d7',
      'menubar.selectionBackground': '#34323e',
      'menubar.selectionForeground': '#4f97d7',
      'menubar.selectionBorder': '#34323e',
      // ---------------------------
      // Snippets
      // ---------------------------
      'editor.snippetTabstopHighlightBackground': '#1e1f24',
      'editor.snippetTabstopHighlightBorder': '#25262c',
      'editor.snippetFinalTabstopHighlightBackground': '#1e1f24',
      'editor.snippetFinalTabstopHighlightBorder': '#25262c',
      // ---------------------------
      // Minimap
      // ---------------------------
      'minimap.findMatchHighlight': '#4f97d7ee',
      'minimap.errorHighlight': '#e0211dee',
      'minimap.warningHighlight': '#d19a66ee',
      'minimapGutter.addedBackground': '#20af81',
      'minimapGutter.modifiedBackground': '#d1951d',
      'minimapGutter.deletedBackground': '#e0211d',
      'minimap.background': '#292b2e99',
      // ---------------------------
      // Contrast Borders (HC support)
      // ---------------------------
      contrastActiveBorder: '#4f97d7',
      contrastBorder: '#1a1b20',
      // ---------------------------
      // Breadcrumb Focus
      // ---------------------------
      'breadcrumb.focusForeground': '#4f97d7',
   },
   tokenColors,
   semanticTokenColors: {
      function: { foreground: '#bc6ec5', fontStyle: 'bold' },
      method: { foreground: '#bc6ec5', fontStyle: 'bold' },
      'function.defaultLibrary': { foreground: '#d2a8ff', fontStyle: 'bold' },
      'method.defaultLibrary': { foreground: '#d2a8ff', fontStyle: 'bold' },
      namespace: '#4f97d7',
      class: '#4f97d7',
      enum: '#4f97d7',
      interface: '#4f97d7',
      struct: '#4f97d7',
      typeParameter: '#b888e2',
      parameter: '#b2b2b2',
      variable: '#ce537a',
      'variable.readonly': '#79c0ff',
      property: '#ce537a',
      'property.readonly': '#79c0ff',
      enumMember: '#d19a66',
      event: '#bc6ec5',
      decorator: '#b888e2',
      macro: '#e18254',
      label: '#b888e2',
      comment: '#6a7a80',
      string: '#20af81',
      keyword: '#4f97d7',
      number: '#E697E6',
      regexp: '#20af81',
      operator: '#87afff',
      '*.async': { fontStyle: 'italic' },
      '*.declaration': { fontStyle: 'bold' },
   }
};};
