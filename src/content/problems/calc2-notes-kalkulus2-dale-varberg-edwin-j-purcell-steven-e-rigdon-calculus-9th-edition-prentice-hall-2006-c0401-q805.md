---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q805"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 5
question_label: "8.2 Exercise 5"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q805.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

*Find each limit in Problems 1-40. Be sure you have an indeterminate form before applying l'Hôpital's Rule.*

$$\lim_{x \to \pi/2} \frac{3 \sec x + 5}{\tan x}$$

## Hint

Both terms blow up at $\pi/2$. Differentiate with $\sec' = \sec\tan$ and $\tan' = \sec^2$.

## Solution

The numerator and denominator both tend to infinity, so apply l'Hôpital's Rule:

$$\lim_{x \to \pi/2} \frac{3 \sec x + 5}{\tan x} = \lim_{x \to \pi/2} \frac{3 \sec x \tan x}{\sec^2 x} = \lim_{x \to \pi/2} \frac{3 \tan x}{\sec x}$$

Since $\tan x/\sec x = \sin x$:

$$= 3 \lim_{x \to \pi/2} \sin x = 3 \cdot 1 = 3$$

$$\boxed{3}$$
