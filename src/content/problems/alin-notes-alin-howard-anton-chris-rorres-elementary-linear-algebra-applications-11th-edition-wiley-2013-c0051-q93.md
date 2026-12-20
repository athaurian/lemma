---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 61
question_label: "T2"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q93.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 66 / book p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In each part use your technology utility to make a conjecture about the form of $A^n$ for positive integer powers of $n$.

(a) $A=\begin{bmatrix}a&1\\0&a\end{bmatrix}$

(b) $A=\begin{bmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{bmatrix}$

## Hint

Compute $A^2$, $A^3$, $A^4$ and look for a pattern. For (b) compare with the addition formulas for sine and cosine.

## Solution

(a) $A^2=\begin{bmatrix}a^2&2a\\0&a^2\end{bmatrix}$, $A^3=\begin{bmatrix}a^3&3a^2\\0&a^3\end{bmatrix}$, so
$$A^n=\begin{bmatrix}a^n&na^{n-1}\\0&a^n\end{bmatrix}.$$

(b) $A$ is a rotation by $-\theta$, so
$$A^n=\begin{bmatrix}\cos n\theta&\sin n\theta\\-\sin n\theta&\cos n\theta\end{bmatrix}.$$
Both formulas are proved by induction using the binomial pattern $\binom{n}{1}=n$ and the addition formulas for sine and cosine.
