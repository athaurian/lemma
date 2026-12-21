---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.14 (Cryptography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1014"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 676 / book p. 662)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 781, Answers to Exercises)"
---

## Problem

If, in addition to the standard alphabet, a period, comma, and question mark were allowed, then 29 plaintext and ciphertext symbols would be available and all matrix arithmetic would be done modulo 29. Under what conditions would a matrix with entries in $Z_{29}$ be invertible modulo 29?

## Hint

29 is prime, so every nonzero residue has a reciprocal modulo 29. Apply Corollary 10.14.3.

## Solution

Since $29$ is prime, the residues modulo 29 with a reciprocal are exactly the nonzero ones. By Theorem 10.14.2 and Corollary 10.14.3, a square matrix $A$ with entries in $Z_{29}$ is invertible modulo 29 if and only if the residue of $\det(A)$ modulo 29 has a reciprocal modulo 29, that is, if and only if
$$\det(A)\not\equiv 0 \pmod{29}.$$
Equivalently, $29$ does not divide $\det(A)$.

## Rubric Notes

Official answer key: $A$ is invertible modulo 29 if and only if $\det(A)\not\equiv 0 \pmod{29}$.
