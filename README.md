# Game Central
Game Central is a final project for CMU's ITC 320 Client Side Scripting course. It is a web application
that allows users to see recommended games (based on prefered platform(s), genre(s), etc) and keep track of their games. Users can add games to their library and set time limits, write
personal notes, and even make reviews of the games they play.

## Technologies
- HTML (Layout)
- CSS (Styling)
- Bootstrap
- JavaScript / JQuery

## API
- We used the RAWG API, which stores informaton for 900,000 video games.
- Their API Docs: https://rawg.io/apidocs 

## Usage
In the "src/" directory, create a "config.js" file with your API key inside a const variable:

```
export const API_KEY = {your api key as a String};
```
This will allow search functionality to work with the API