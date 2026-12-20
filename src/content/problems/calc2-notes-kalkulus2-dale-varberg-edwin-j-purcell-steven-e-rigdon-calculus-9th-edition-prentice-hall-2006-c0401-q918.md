---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q918"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 18
question_label: "8.3 Exercise 18"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q918.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-24, evaluate each improper integral or show that it diverges.

$$\int_{-\infty}^{\infty} \frac{dx}{(x^2+16)^2}$$

## Hint

Substitute $x = 4\tan\theta$ and use $1+\tan^2\theta = \sec^2\theta$.

## Solution

Let $x = 4\tan\theta$, $dx = 4\sec^2\theta\,d\theta$. Since $x^2+16 = 16\sec^2\theta$,

$$\int \frac{dx}{(x^2+16)^2} = \int \frac{4\sec^2\theta}{256\sec^4\theta}\,d\theta = \frac{1}{64}\int \cos^2\theta\,d\theta = \frac{1}{128}(\theta + \sin\theta\cos\theta).$$

With $\theta = \arctan(x/4)$, $\sin\theta = \frac{x}{\sqrt{x^2+16}}$ and $\cos\theta = \frac{4}{\sqrt{x^2+16}}$, so $\sin\theta\cos\theta = \frac{4x}{x^2+16}$. Therefore

$$\int_{-\infty}^{\infty} \frac{dx}{(x^2+16)^2} = \frac{1}{128}\left[\arctan\frac{x}{4} + \frac{4x}{x^2+16}\right]_{-\infty}^{\infty} = \frac{1}{128}\left(\frac{\pi}{2} + \frac{\pi}{2}\right) = \boxed{\frac{\pi}{128}}.$$
