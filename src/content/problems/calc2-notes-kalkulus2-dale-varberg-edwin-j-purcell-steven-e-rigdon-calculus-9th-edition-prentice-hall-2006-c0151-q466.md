---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q466
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 44
question_label: '44'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 199 / book p. 190)
has_diagram: false
---

## Problem

Use the Mean Value Theorem to prove that
$$\lim_{x \to \infty}\left(\sqrt{x+2} - \sqrt{x}\right) = 0$$

## Hint

Write $\sqrt{x+2} - \sqrt{x}$ as the difference of $f(t) = \sqrt{t}$ at the endpoints of $[x, x+2]$ and apply the MVT.

## Solution

Let $f(t) = \sqrt{t}$ on $[x, x+2]$ ($x > 0$). By the MVT there is $c \in (x, x+2)$ with
$$\sqrt{x+2} - \sqrt{x} = f'(c)\,(x+2-x) = \frac{1}{2\sqrt{c}} \cdot 2 = \frac{1}{\sqrt{c}}.$$
Since $c > x$,
$$0 < \sqrt{x+2} - \sqrt{x} = \frac{1}{\sqrt{c}} < \frac{1}{\sqrt{x}},$$
and $\frac{1}{\sqrt{x}} \to 0$ as $x \to \infty$. By the squeeze theorem,
$$\boxed{\lim_{x \to \infty}\left(\sqrt{x+2} - \sqrt{x}\right) = 0}$$
