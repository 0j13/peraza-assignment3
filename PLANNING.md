# Project Plan

## Project Idea

### What it does
This app is designed to help with language learning and be used as a supplement to other language learning material. The user chooses from a list of available languages and can then move through lessons in their target language <br>
It also has a built-in translator that lets users quickly translate any new words they encounter during lessons.
### Who will use it
It's designed for anyone who wants to learn a language, but it mainly targets beginners as the lessons start from the basics (like simple sentences and common words). Users must also complete the first lesson before moving on to more advanced lessons. 

## Pages

- **Homepage:** this is the landing page and introduces the user to the app. They can select a language to learn, and start the first lesson.

- **Lesson:** this is the first and only lesson the user can complete. It has a progress bar showing the user's progress as they complete the lesson (the first section has them select the correct meaning of a word, and the second half has them select the correct translation of the sentence), and a submit button at the bottom of the page.

- **Translator:** the first text box is for the user to type a sentence or word in English, with the second text box outputting the translation in their target language.

## Components 
**All:**
- Header.jsx
- Footer.jsx
<br>

**Homepage:**
- Title.jsx
- Language.jsx
- Cards.jsx
<br>

**Lesson:** 
- Progress.jsx
- Words.jsx
- Sentences.jsx
<br>

**Translator:**
- Title2.jsx
- Translation.jsx

## Wireframes

![Wireframes of all three pages](docs/wireframe.png)

## Notes
**Keep in mind:** This web app only serves as an example for when a user selects a language, so all content is personalized to match that language (ex. the translation only going from English to Ukrainian).
<br>
**Homepage:**
- The card highlighted in purple in the second section is the language the user has selected. When the user first loads the page, it would have a white background instead (these cards would also have the flag of the country in the circle).
- The second section is for the lessons (of which only the first one can be clicked, with the rest being "greyed out").
<br>

**Lesson:** 
- In the top left corner, next to the progress bar, is an "exit" button that takes the user back to the homepage.
- The first question is asking the user to select the correct translation of a word, while the second is of a sentence.
- When an element is selected, the background colour turns magenta. 
- The progress bar moves from 0% to 50% when the first question is answered, then to 100% when both are answered.
<br>

**Translator:**
- The words inputted into the first text box are immediately translated and outputted into the second.

