---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $A$ is invertible and $k$ is any nonzero scalar, then $(kA)^n=k^nA^n$ for all integer values of $n$.

## Hint

Prove the nonnegative case by induction and the negative case from $(kA)^{-1}=k^{-1}A^{-1}$.

## Solution

For $n\ge0$ we prove $(kA)^n=k^nA^n$ by induction. For $n=0$, $(kA)^0=I=k^0A^0$. If $(kA)^n=k^nA^n$, then
$$(kA)^{n+1}=(kA)^n(kA)=k^nA^n\cdot kA=k^{n+1}A^{n+1}.$$
For $n<0$ write $n=-m$ with $m>0$. Since $kA$ is invertible with $(kA)^{-1}=k^{-1}A^{-1}$,
$$(kA)^n=((kA)^{-1})^m=(k^{-1}A^{-1})^m=k^{-m}A^{-m}=k^nA^n.$$
