---
id: "dm2-quiz-01-q03"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 1 Matematika Diskret 2 (Semester Genap 2022/2023)"
paper_slug: "dm2-quiz-01"
question_number: 3
question_label: "3"
points: 30
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 1.pdf (p. 1)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 1.pdf (p. 2)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 1.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper is archived. The problem statement is recovered from the solution sheet, which restates it on page 1 before the worked solution."
  - "Academic year and term are printed in the source title (Semester Genap 2022/2023)."
---

## Problem

3. Gunakan Fermat's Little Theorem untuk mencari hasil $7^{150} \bmod 13$ !

Hint : Jika $p$ bilangan prima dan $a$ bilangan bulat yang tak habis dibagi $p$, maka berlaku : $a^{p-1} \equiv 1 \pmod p$

## Hint

Fermat's little theorem gives $7^{12} \equiv 1 \pmod{13}$. Reduce the exponent 150 modulo 12, then evaluate the remaining small power.

## Solution

Fermat's little theorem: if $p$ is prime and $p \nmid a$, then $a^{p-1} \equiv 1 \pmod p$. Here $p = 13$ is prime and $13 \nmid 7$, so

$$7^{12} \equiv 1 \pmod{13}.$$

Since $150 = 12 \cdot 12 + 6$,

$$7^{150} = (7^{12})^{12} \cdot 7^{6} \equiv 1^{12} \cdot 7^{6} \equiv 7^{6} \pmod{13}.$$

Since $7^{2} = 49 \equiv 10 \pmod{13}$,

$$7^{6} = (7^{2})^{3} \equiv 10^{3} = 1000 \equiv 12 \pmod{13}$$

because $1000 = 76 \cdot 13 + 12$. Hence $7^{150} \bmod 13 = \boxed{12}$.

## Rubric Notes

Point weight printed in the source: [30 poin].

Official final answer, verbatim: Sehingga jawabannya : $7^{150} \bmod 13 \equiv 12 \pmod{13}$.

Re-checked with Python: `pow(7, 150, 13)` is 12.
