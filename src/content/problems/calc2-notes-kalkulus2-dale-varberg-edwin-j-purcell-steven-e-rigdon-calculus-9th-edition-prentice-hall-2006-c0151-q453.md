---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q453
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 31
question_label: '31'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

Prove that if $F'(x) = D$ for all $x$ in $(a,b)$ then there is a constant $C$ such that $F(x) = Dx + C$ for all $x$ in $(a,b)$. Hint: Let $G(x) = Dx$ and apply Theorem B.

## Hint

Consider $H(x) = F(x) - Dx$: its derivative vanishes, so Problem 29 makes it constant.

## Solution

Let $G(x) = F(x) - Dx$. Then
$$G'(x) = F'(x) - D = 0$$
for all $x \in (a,b)$. By Problem 29, $G$ is constant: $G(x) = C$. Hence
$$F(x) = Dx + C.$$

$$\boxed{F(x) = Dx + C}$$
