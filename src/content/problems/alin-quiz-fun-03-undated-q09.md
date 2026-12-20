---
id: "alin-quiz-fun-03-undated-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 3 Aljabar Linier"
paper_slug: "alin-quiz-fun-03-undated"
question_number: 9
question_label: "9"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (pp. 15-16)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (pp. 15-16)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the problem statement and answer are recovered from the pembahasan slides."
  - "The multiple-choice options are not reproduced in the pembahasan, so the entry is recorded as short-answer. The answer is printed on the slide."
  - "The slides are dated 26 April 2021 but print no academic year or term."
---

## Problem

Diberikan vektor $a = \begin{pmatrix} 1 & 0 \\ 2 & -4 \end{pmatrix}$ dan $b = \begin{pmatrix} 0 & 0 \\ 1 & -1 \end{pmatrix}$ di $M_{2 \times 2}$ dengan fungsi hasil kali dalam sebagai berikut:

$$\langle a, b \rangle = \operatorname{Trace}(a^T b)$$

Maka sudut antara $a$ dan $b$ adalah ...

## Hint

Here $\langle a,b \rangle = \operatorname{Trace}(a^T b)$. Compute the trace of $a^T b$ for the numerator, and $\langle a,a \rangle$, $\langle b,b \rangle$ for the norms.

## Solution

First compute

$$a^T b = \begin{pmatrix} 1 & 2 \\ 0 & -4 \end{pmatrix} \begin{pmatrix} 0 & 0 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} 2 & -2 \\ -4 & 4 \end{pmatrix},$$

so $\langle a, b \rangle = \operatorname{Trace}(a^T b) = 2 + 4 = 6$.

The norms come from the same inner product:

$$\|a\|^2 = \langle a, a \rangle = 1^2 + 0^2 + 2^2 + (-4)^2 = 21, \qquad \|b\|^2 = 0^2 + 0^2 + 1^2 + (-1)^2 = 2.$$

Therefore

$$\cos \theta = \frac{\langle a, b \rangle}{\|a\| \|b\|} = \frac{6}{\sqrt{21}\sqrt{2}} = \frac{6}{\sqrt{42}}, \qquad \theta = \cos^{-1}\left(\frac{6}{\sqrt{42}}\right).$$

## Rubric Notes

Official answer (verbatim): $\cos^{-1}(6/\sqrt{42})$.

Verbatim computation: $A^T B = \begin{pmatrix} 2 & -2 \\ -4 & 4 \end{pmatrix}$.

$\theta = \cos^{-1} \frac{a.b}{\|a\| \|b\|} = \cos^{-1} \frac{\operatorname{Trace}(a^T b)}{\|a\| \|b\|} = \cos^{-1} \frac{4 + 2}{\|a\| \|b\|} = \cos^{-1} \frac{6}{\sqrt{1^2 + 2^2 + (-4)^2} \cdot \sqrt{1^2 + (-1)^2}} = \cos^{-1} \frac{6}{\sqrt{21} \cdot \sqrt{2}} = \cos^{-1} \frac{6}{\sqrt{42}}$.
