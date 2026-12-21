---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.6, Exercise Set 10.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es106"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "matrix-algebra"
proposed_topics:
  - "game-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q46.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 592 / book p. 578)"
rubric_files: []
has_diagram: false
---

## Problem

7. Verify the statement in the last paragraph of Example 3.

## Hint

In Example 3 the payoff matrix is $\begin{bmatrix} .85 & .70 \\ .60 & .90 \end{bmatrix}$ and the virus strategy is $q = (4/9, 5/9)$. Compute $Aq$ and note that both entries are equal.

## Solution

Example 3 has the payoff matrix
$$A = \begin{bmatrix} .85 & .70 \\ .60 & .90 \end{bmatrix}$$
and the claim is that a virus distribution of $\frac49$ of strain 1 and $\frac59$ of strain 2 gives the same $76.7\%$ of resistant citizens for every government strategy $p$. With $q = \left(\frac49, \frac59\right)$,
$$Aq = \begin{bmatrix} .85 \cdot \frac49 + .70 \cdot \frac59 \\ .60 \cdot \frac49 + .90 \cdot \frac59 \end{bmatrix} = \begin{bmatrix} \frac{3.4 + 3.5}{9} \\ \frac{2.4 + 4.5}{9} \end{bmatrix} = \begin{bmatrix} \frac{23}{30} \\ \frac{23}{30} \end{bmatrix}.$$
Both entries equal $\frac{23}{30} = .7666\ldots$, so for any strategy $p = (p_1, p_2)$,
$$E(p, q) = pAq = \frac{23}{30}(p_1 + p_2) = \frac{23}{30} \approx 76.7\%.$$
Hence the percentage of resistant citizens is independent of the government's inoculation strategy, as claimed.
