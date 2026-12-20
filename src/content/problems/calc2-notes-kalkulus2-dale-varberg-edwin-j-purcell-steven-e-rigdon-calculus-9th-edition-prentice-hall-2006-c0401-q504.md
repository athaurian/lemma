---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q504"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 30
question_label: "7.6 Exercise 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q504.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-30, use the table of integrals on the inside back cover, perhaps combined with a substitution, to evaluate the given integrals.

$$\int \frac{1}{(9+x^2)^3}\,dx$$

## Hint

Use the substitution $x = 3\tan\theta$.

## Solution

Let $x = 3\tan\theta$, so $dx = 3\sec^2\theta\,d\theta$ and $(9+x^2)^3 = 729\sec^6\theta$. Then

$$\int \frac{dx}{(9+x^2)^3} = \frac{1}{243}\int \cos^4\theta\,d\theta = \frac{1}{243}\left(\frac{3\theta}{8}+\frac{\sin 2\theta}{4}+\frac{\sin 4\theta}{32}\right)+C.$$

Here $\sin\theta = \frac{x}{\sqrt{x^2+9}}$ and $\cos\theta = \frac{3}{\sqrt{x^2+9}}$, so

$$\sin 2\theta = \frac{6x}{x^2+9}, \qquad \sin 4\theta = \frac{12x(9-x^2)}{(x^2+9)^2}.$$

Therefore

$$\boxed{\frac{1}{648}\arctan\frac{x}{3} + \frac{x}{162(x^2+9)} + \frac{x(9-x^2)}{648(x^2+9)^2} + C}$$
