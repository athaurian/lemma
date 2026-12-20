---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q017"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 64
question_label: "7.2 Exercise 64"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q017.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Problem 61 to derive

$$\int \cos^6 3x \, dx = \frac{1}{18}\sin 3x \cos^5 3x + \frac{5}{72}\sin 3x \cos^3 3x + \frac{5}{48}\sin 3x \cos 3x + \frac{5}{16}x + C$$

## Hint

Apply the reduction formula $I_{\alpha} = \frac{\cos^{\alpha-1}3x \sin 3x}{3\alpha} + \frac{\alpha-1}{\alpha}I_{\alpha-2}$ for $\alpha = 6, 4, 2$, with $I_0 = x$.

## Solution

From Problem 61 with $\beta = 3$, let $I_{\alpha} = \int \cos^{\alpha}3x \, dx$. Then

$$I_{\alpha} = \frac{\cos^{\alpha-1}3x \sin 3x}{3\alpha} + \frac{\alpha-1}{\alpha}I_{\alpha-2}, \qquad I_0 = x.$$

First $I_2 = \frac{\cos 3x \sin 3x}{6} + \frac{1}{2}I_0 = \frac{\cos 3x \sin 3x}{6} + \frac{x}{2}$.

Then $I_4 = \frac{\cos^3 3x \sin 3x}{12} + \frac{3}{4}I_2 = \frac{\cos^3 3x \sin 3x}{12} + \frac{\cos 3x \sin 3x}{8} + \frac{3x}{8}$.

Finally,

$$I_6 = \frac{\cos^5 3x \sin 3x}{18} + \frac{5}{6}I_4 = \frac{\cos^5 3x \sin 3x}{18} + \frac{5\cos^3 3x \sin 3x}{72} + \frac{5\cos 3x \sin 3x}{48} + \frac{5x}{16}.$$

Hence

$$\boxed{\int \cos^6 3x \, dx = \frac{1}{18}\sin 3x \cos^5 3x + \frac{5}{72}\sin 3x \cos^3 3x + \frac{5}{48}\sin 3x \cos 3x + \frac{5}{16}x + C}.$$

