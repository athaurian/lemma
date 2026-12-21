---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 93
question_label: "21"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q93.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 211)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Use the Wronskian to show that the functions $f_1(x) = \sin x$, $f_2(x) = \cos x$, and $f_3(x) = x\cos x$ are linearly independent vectors in $C^\infty(-\infty, \infty)$.

## Hint

Compute the $3 \times 3$ Wronskian and evaluate it at a convenient point.

## Solution

The Wronskian is
$$W(x) = \begin{vmatrix} \sin x & \cos x & x\cos x \\ \cos x & -\sin x & \cos x - x\sin x \\ -\sin x & -\cos x & -2\sin x - x\cos x \end{vmatrix} = 2\sin x.$$
At $x = \pi/2$, $W = 2 \neq 0$, so the Wronskian is not identically zero and the functions are linearly independent.
