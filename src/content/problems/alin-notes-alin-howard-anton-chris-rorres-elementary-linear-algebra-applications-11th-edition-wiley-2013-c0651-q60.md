---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.16 (Age-Specific Population Growth)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1016"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 696 / book p. 682)"
rubric_files: []
---

## Problem

Show that a population is eventually decreasing if and only if its net reproduction rate is less than 1. Similarly, show that a population is eventually increasing if and only if its net reproduction rate is greater than 1.

## Hint

$R=q(1)$ and $q$ is strictly decreasing on $\lambda>0$ with $q(\lambda_1)=1$. Use $\mathbf{x}^{(k)}\simeq c\lambda_1^{k}\mathbf{x}_1$.

## Solution

The net reproduction rate is $R=q(1)$. The function $q$ is strictly decreasing for $\lambda>0$ and satisfies $q(\lambda_1)=1$, where $\lambda_1$ is the positive eigenvalue.

If $R>1$, then $q(1)>q(\lambda_1)$, so $1<\lambda_1$. If $R<1$, then $q(1)<q(\lambda_1)$, so $1>\lambda_1$. (And $R=1$ gives $\lambda_1=1$.)

For large $k$, $\mathbf{x}^{(k)}\simeq c\lambda_1^{k}\mathbf{x}_1$ with $c>0$ and $\mathbf{x}_1$ positive, so the population size grows like $\lambda_1^{k}$. It is eventually increasing when $\lambda_1>1$ and eventually decreasing when $\lambda_1<1$. Combining with the comparisons above, the population is eventually increasing if and only if $R>1$ and eventually decreasing if and only if $R<1$.
