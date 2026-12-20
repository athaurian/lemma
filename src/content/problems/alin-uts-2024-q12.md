---
id: "alin-uts-2024-q12"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 12
question_label: "12"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$\\{x,\\ \\sin x\\cos x,\\ x^2\\}$"
  - key: "b"
    text: "$\\{x,\\ 1+x,\\ \\sin x\\}$"
  - key: "c"
    text: "$\\{3,\\ x+x^2,\\ x^2+x^3\\}$"
  - key: "d"
    text: "$\\{3,\\ \\sin^2(x),\\ \\cos^2(x),\\ x^2\\}$"
correct_choice: "d"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uts-2024-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 35-36)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini himpunan di ruang vektor $C[0,1]$ yang bergantung linear adalah…

a. $\{x,\ \sin x\cos x,\ x^2\}$

b. $\{x,\ 1+x,\ \sin x\}$

c. $\{3,\ x+x^2,\ x^2+x^3\}$

d. $\{3,\ \sin^2(x),\ \cos^2(x),\ x^2\}$

## Hint

A set is linearly dependent when some nontrivial linear combination of its elements is the zero function. Look for a known identity among the functions, such as $\sin^2 x + \cos^2 x = 1$.

## Solution

The answer is **d**.

- **d. Dependent.** Take the nontrivial combination
  $$1\cdot 3 + (-3)\sin^2 x + (-3)\cos^2 x + 0\cdot x^2 = 3 - 3(\sin^2 x + \cos^2 x) = 0,$$
  so $3 = 3\sin^2 x + 3\cos^2 x$ is a combination of the other elements.
- **a. Independent.** If $ax + b\sin x\cos x + cx^2 = 0$ on $[0,1]$, then $ax + \frac{b}{2}\sin 2x + cx^2 = 0$. Differentiating twice gives $-2b\sin 2x + 2c = 0$. Evaluating at $x = 0$ gives $c = 0$, then $b = 0$, and finally $a = 0$.
- **b. Independent.** If $ax + b(1+x) + c\sin x = 0$, then at $x = 0$ we get $b = 0$, so $ax + c\sin x = 0$. Differentiating gives $a + c\cos x = 0$. Evaluating at $x = \pi/2$ gives $a = 0$, and then $c = 0$.
- **c. Independent.** $a\cdot 3 + b(x+x^2) + c(x^2+x^3) = 0$ as a polynomial gives $3a = 0$, $b = 0$, $b + c = 0$ and $c = 0$, so $a = b = c = 0$.