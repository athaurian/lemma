---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q319"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 75
question_label: "10.2 Exercise 75"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

If a horizontal hyperbola and a vertical hyperbola have the same asymptotes, show that their eccentricities $e$ and $E$ satisfy $e^{-2} + E^{-2} = 1$.

## Hint

Write the asymptotes with slope $m$: for the horizontal hyperbola $\frac{b}{a} = m$, and for the vertical one $\frac{B}{A} = \frac{1}{m}$.

## Solution

Let the horizontal hyperbola be $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ with asymptotes $y = \pm\frac{b}{a}x$, and the vertical one $\frac{y^2}{A^2} - \frac{x^2}{B^2} = 1$ with asymptotes $y = \pm\frac{A}{B}x$.

Sharing the asymptotes means

$$\frac{b}{a} = \frac{A}{B}.$$

The eccentricities satisfy

$$e^2 = 1 + \frac{b^2}{a^2}, \qquad E^2 = 1 + \frac{B^2}{A^2}.$$

Using $\frac{A}{B} = \frac{b}{a}$, we get $\frac{B}{A} = \frac{a}{b}$, and so

$$\frac{1}{e^2} + \frac{1}{E^2} = \frac{1}{1 + \frac{b^2}{a^2}} + \frac{1}{1 + \frac{a^2}{b^2}} = \frac{a^2}{a^2 + b^2} + \frac{b^2}{a^2 + b^2} = 1.$$

So $e^{-2} + E^{-2} = 1$.
