---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q146"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.2"
paper_slug: "varberg-calculus-9e-ps02"
question_number: 63
question_label: "63"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 24)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that $|x| < |y| \iff x^{2} < y^{2}$ by giving a reason for each of these steps:
$$|x| < |y| \Rightarrow |x||x| \leq |x||y| \quad\text{and}\quad |x||y| < |y||y|$$
$$\Rightarrow |x|^{2} < |y|^{2}$$
$$\Rightarrow x^{2} < y^{2}$$
Conversely,
$$x^{2} < y^{2} \Rightarrow |x|^{2} < |y|^{2}$$
$$\Rightarrow |x|^{2} - |y|^{2} < 0$$
$$\Rightarrow (|x| - |y|)(|x| + |y|) < 0$$
$$\Rightarrow |x| - |y| < 0$$
$$\Rightarrow |x| < |y|$$

## Hint

In the first chain multiply $|x| < |y|$ by $|x| \geq 0$ and by $|y| > 0$. In the last step use $|x| + |y| > 0$ and $|x|^{2} = x^{2}$.

## Solution

Forward: from $|x| < |y|$, multiplying by $|x| \geq 0$ gives $|x|^{2} \leq |x||y|$, and multiplying by $|y| > 0$ gives $|x||y| < |y|^{2}$. Chaining: $|x|^{2} < |y|^{2}$, and since $|x|^{2} = x^{2}$ and $|y|^{2} = y^{2}$, we get $x^{2} < y^{2}$.

Conversely: $x^{2} < y^{2}$ gives $|x|^{2} < |y|^{2}$, hence $|x|^{2}-|y|^{2} < 0$, that is $(|x|-|y|)(|x|+|y|) < 0$. If $|x| + |y| = 0$ then $|x| = |y| = 0$, contradicting $|x|^{2} < |y|^{2}$. So $|x| + |y| > 0$, and dividing gives $|x| - |y| < 0$, that is $|x| < |y|$.
