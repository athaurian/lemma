---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.14 (Cryptography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1014"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q39.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 676 / book p. 662)"
rubric_files: []
---

## Problem

Show that the modular equation $4x=1 \pmod{26}$ has no solution in $Z_{26}$ by successively substituting the values $x=0,1,2,\ldots,25$.

## Hint

$4x$ is always even, while every representative of $1 \pmod{26}$ is odd.

## Solution

Substituting gives
$$4x \bmod 26 \in \{0,4,8,12,16,20,24,2,6,10,14,18,22\},$$
repeating with period $13$ as $x$ runs from $0$ to $25$ (for example $x=0$ gives $0$, $x=1$ gives $4$, $x=6$ gives $24$, $x=7$ gives $28 \bmod 26=2$). The value $1$ never occurs.

In general $4x$ is even and $26$ is even, so $4x-26k$ is even for every integer $k$, and it can never equal the odd number $1$. Equivalently, $\gcd(4,26)=2\neq 1$, so $4$ has no reciprocal modulo $26$.

## Verification

The script `pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q39.py` substitutes all $26$ values and checks that none satisfies the equation.
