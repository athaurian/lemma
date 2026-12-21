---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.15 (Genetics)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1015"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 686 / book p. 672)"
rubric_files: []
---

## Problem

Show that if $M=PDP^{-1}$, then $M^{n}=PD^{n}P^{-1}$ for $n=1,2,\ldots$.

## Hint

Induct on $n$. For the step from $n$ to $n+1$, use $PP^{-1}=I$.

## Solution

For $n=1$ the statement is the hypothesis. Assume $M^{n}=PD^{n}P^{-1}$. Then
$$M^{n+1}=M^{n}M=PD^{n}P^{-1}PDP^{-1}=PD^{n}DP^{-1}=PD^{n+1}P^{-1},$$
where $P^{-1}P=I$ was used. Hence by induction the identity holds for every positive integer $n$.

Since a diagonal matrix satisfies $D^{n}=\operatorname{diag}(\lambda_1^{n},\ldots,\lambda_k^{n})$, this gives an explicit formula for the powers of $M$.
