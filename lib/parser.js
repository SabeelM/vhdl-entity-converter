"use babel"
// Copyright (C) 2016 Pete Burgers
//
//     This program is free software: you can redistribute it and/or modify
//     it under the terms of the GNU General Public License as published by
//     the Free Software Foundation, either version 3 of the License, or
//     (at your option) any later version.
//
//     This program is distributed in the hope that it will be useful,
//     but WITHOUT ANY WARRANTY; without even the implied warranty of
//     MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
//     GNU General Public License for more details.
//
//     You should have received a copy of the GNU General Public License
//     along with this program.  If not, see <http://www.gnu.org/licenses/>.

class parser {
  constructor(text) {
    this.text = this._strip_comments(text)
    this.text = this.text.replace(/\r/g, " ")
    this.text = this.text.replace(/\n/g, " ")
  }

  get name() {
    return this.text.match(/entity\s+(\w+)\s/i)[1]
  }

  get generics() {
    const generics = []
    const genericMatch = this.text.match(/generic\s*\((.*?)\)\s*;\s*port\s*\(/i)
    if (genericMatch) {
      const genericText = genericMatch[1] + ";" // Append a semicolon, to help match the last item
      const genericRegExp = /(\w+)\s*:\s?(.*?)(?::=\s*(.*?))?;/g
      let match = genericRegExp.exec(genericText)
      while (match) {
        let match_1 = match[1]
        let match_2 = match[2].trim()

        // If the generic has a default value, trim it
        let match_3 = match[3]
        if (match_3) {
          match_3 = match_3.trim()
        }

        // Add the generic to the list
        generics.push({name: match_1,
                       type: match_2,
                       default: match_3
                     })
                     
        // Get the next match
        match = genericRegExp.exec(genericText)
      }
    }
    return generics
  }

  get ports() {
    let ports = []
    const portMatch = this.text.match(/port\s*\((.*?)\)\s*;\s*(end|attribute).*;/i)
    if (portMatch) {
      const portText = portMatch[1] + ";" // Append a semicolon, to help match the last item
      const portRegExp = /(\w+)\s*:\s*(\w+)\s+(.*?)\s*;/g
      let match = portRegExp.exec(portText)
      while (match) {
        ports.push({name: match[1],
                    dir: match[2],
                    type: match[3]
                  })
        match = portRegExp.exec(portText)
      }
    }
    return ports
  }

  _strip_comments(text) {
    var result = ""
    for (const line of text.split("\n")) {
      result += line.split("--")[0] + " "
    }
    return result
  }
}

module.exports = {parser}