---
id: "dm2-quiz-03-q02"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 3 Matematika Diskret 2 - Relations"
paper_slug: "dm2-quiz-03"
question_number: 2
question_label: "2a-b"
points: null
language: "id"
topics:
  - "relations"
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 3.pdf (p. 3)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 3.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper is archived. The statement is recovered from the solution sheet (p. 3)."
  - "The paper prints only the date (Rabu, 3 Mei 2023); academic year and term are inferred from it as 2022/2023 Even."
  - "The solution lists only three of the five equivalence classes and its partition leaves out 3, 13, 23 and 5; see the Verification Note."
---

## Problem

2. Diketahui himpunan $A = \{x \mid x \text{ adalah bilangan prima} < 30\}$.

Relasi $R = \{(x, y) \in A \times A \mid 5 \text{ habis membagi } (x - y)\}$ adalah relasi ekivalen pada $A$.

a. Tentukan kelas-kelas ekivalen yang terbentuk dari relasi $R$ beserta anggota masing-masing kelas.
b. Tuliskan partisi dari $A$ yang terbentuk berdasarkan relasi $R$.

## Hint

Two primes are related exactly when they have the same remainder modulo 5. List the primes below 30 and group them by that remainder.

## Solution

The primes below 30 are $A = \{2, 3, 5, 7, 11, 13, 17, 19, 23, 29\}$. Since $5 \mid (x - y)$ is the same as $x \equiv y \pmod 5$, the relation is congruence modulo 5: it is reflexive ($5 \mid 0$), symmetric ($5 \mid (x-y)$ implies $5 \mid (y-x)$) and transitive ($5 \mid (x-y)$ and $5 \mid (y-z)$ imply $5 \mid (x-z)$). Grouping by remainder:

$$[2] = \{2, 7, 17\}, \quad [3] = \{3, 13, 23\}, \quad [5] = \{5\}, \quad [11] = \{11\}, \quad [19] = \{19, 29\}.$$

**a.** These are the five equivalence classes.

**b.** The partition is the set of classes:

$$P = \{\{2, 7, 17\}, \{3, 13, 23\}, \{5\}, \{11\}, \{19, 29\}\}.$$

The classes are disjoint and their union is all of $A$.

## Rubric Notes

Official solution, p. 3, verbatim (math in KaTeX):

a. Tidak perlu menyebutkan semua anggota yang berelasi.

$$[2] = \{2, 7, 17\}, \quad [11] = \{11\}, \quad [19] = \{19, 29\}$$

b. Partisi dari A

$$P = \{\{2, 7, 17\}, \{11\}, \{19,29\}\}$$

[Verification Note: The listed classes are correct but incomplete: $3, 13, 23$ form $[3]$ and $5$ forms $[5]$, so the full partition is $\{\{2,7,17\},\{3,13,23\},\{5\},\{11\},\{19,29\}\}$ (checked with Python).]