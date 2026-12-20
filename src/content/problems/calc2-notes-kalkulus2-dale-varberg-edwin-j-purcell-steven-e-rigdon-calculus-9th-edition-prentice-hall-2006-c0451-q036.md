---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q036"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 24
question_label: "8.4 Exercise 24"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q036.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_0^{\pi/4} \frac{\sec^2 x}{(\tan x-1)^2}\,dx$$

## Hint

Substitute $u = \tan x - 1$. The singularity sits at the upper endpoint $x = \pi/4$.

## Solution

Let $u = \tan x - 1$, $du = \sec^2 x\,dx$. As $x \to \pi/4^-$, $u \to 0^-$, so

$$\int_0^{\pi/4} \frac{\sec^2 x}{(\tan x-1)^2}\,dx = \int_{-1}^{0^-} \frac{du}{u^2} = \left[-\frac{1}{u}\right]_{-1}^{0^-}.$$

Since $-\frac{1}{u} \to +\infty$ as $u \to 0^-$, the integral diverges.