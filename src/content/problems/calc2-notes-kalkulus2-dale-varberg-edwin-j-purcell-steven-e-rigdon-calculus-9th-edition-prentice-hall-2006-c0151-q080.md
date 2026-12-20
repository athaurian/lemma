---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q080
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Concepts Test'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-concepts
question_number: 31
question_label: '31'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: true-false
choices:
- key: 'True'
  text: 'True'
- key: 'False'
  text: 'False'
correct_choice: 'True'
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

$\lim_{x \to 0} \frac{\tan x}{3x} = \frac{1}{3}$.

## Hint

Use $\lim_{x \to 0}\frac{\tan x}{x} = 1$, or l'Hôpital's rule.

## Solution

$\frac{\tan x}{3x} = \frac{1}{3}\cdot\frac{\tan x}{x}$, and
$$\lim_{x \to 0}\frac{\tan x}{x} = \lim_{x \to 0}\frac{\sin x}{x}\cdot\frac{1}{\cos x} = 1 \cdot 1 = 1$$
(or by l'Hôpital, $\frac{\sec^2 x}{1} \to 1$). Hence the limit is $\frac{1}{3} \cdot 1 = \frac{1}{3}$. The assertion is true.

$$\boxed{\text{True}}$$
