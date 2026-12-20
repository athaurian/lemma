---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q001"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 36
question_label: "8.3 Exercise 36"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q001.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 451)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In electromagnetic theory, the magnetic potential $u$ at a point on the axis of a circular coil is given by

$$u = Ar\int_a^{\infty} \frac{dx}{(r^2+x^2)^{3/2}}$$

where $A$, $r$, and $a$ are constants. Evaluate $u$.

## Hint

Substitute $x = r\tan\theta$ and integrate the resulting trigonometric expression.

## Solution

Let $x = r\tan\theta$, so $dx = r\sec^2\theta\,d\theta$ and $(r^2+x^2)^{3/2} = r^3\sec^3\theta$. Then

$$\int \frac{dx}{(r^2+x^2)^{3/2}} = \int \frac{r\sec^2\theta}{r^3\sec^3\theta}\,d\theta = \frac{1}{r^2}\int \cos\theta\,d\theta = \frac{\sin\theta}{r^2} = \frac{x}{r^2\sqrt{r^2+x^2}}.$$

Evaluating between $a$ and $\infty$, where $x/\sqrt{r^2+x^2} \to 1$,

$$\int_a^{\infty} \frac{dx}{(r^2+x^2)^{3/2}} = \frac{1}{r^2} - \frac{a}{r^2\sqrt{r^2+a^2}}.$$

Therefore

$$u = Ar\left(\frac{1}{r^2} - \frac{a}{r^2\sqrt{r^2+a^2}}\right) = \boxed{\frac{A}{r}\left(1 - \frac{a}{\sqrt{r^2+a^2}}\right)}.
