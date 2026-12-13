# VHDL Entity Converter README

Fork and expansion of the [Atom VHDL Entity Converter](https://github.com/sneakypete81/atom-vhdl-entity-converter) for VSCode. 

## Features

Copy entity as component to clipboard
![Copy_as_component](https://raw.githubusercontent.com/SabeelM/vhdl-entity-converter/master/images/Copy_as_component.gif)

Copy entity as instantiation to clipboard
![Copy_as_instance](https://raw.githubusercontent.com/SabeelM/vhdl-entity-converter/master/images/Copy_as_instance.gif)

Copy entity ports as signal declarations to clipboard
![Copy_as_signals](https://raw.githubusercontent.com/SabeelM/vhdl-entity-converter/master/images/Copy_as_signals.gif)

Copy entity generics as constant declarations to clipboard
![Copy_as_constants](https://raw.githubusercontent.com/SabeelM/vhdl-entity-converter/master/images/Copy_as_constants.gif)

## Extension Settings
This extension contributes the following settings:

* `vhdl-entity-converter.signalPrefix`: Prefix to all signals for signal declarations when performing copy ports as signals.
* `vhdl-entity-converter.constPrefix`: Prefix to all constants for constant declarations when performing copy generics as constants.
* `vhdl-entity-converter.instancePrefix`: Prefix to entity instantiations.
* `vhdl-entity-converter.indentType`: Indent either spaces or tab.
* `vhdl-entity-converter.indentSpaceCount`: How many spaces for each indentation level when the above is selected.
* `vhdl-entity-converter.keywordCasing`: Select upper/lower case for VHDL Keywords (note: casing of types that are copied will remain in their casing).
* `vhdl-entity-converter.columnAlignment`: When enabled, it vertically aligns all constants / signals / ports.
* `vhdl-entity-converter.libraryName`: Library name used for entity instantiations.

## Known Issues
None.

## Requirements
None.

## Release Notes
Changes in each release are documented in the ![CHANGELOG](https://raw.githubusercontent.com/SabeelM/vhdl-entity-converter/refs/heads/master/CHANGELOG.md)

## License
This extension is published under the ![GNU GPL license](https://raw.githubusercontent.com/SabeelM/vhdl-entity-converter/refs/heads/master/LICENSE.md).

