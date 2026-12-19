---
id: "calc2-quiz-02-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 2 Kalkulus 2 - Kode Soal A (Calculus 2)"
paper_slug: "calc2-quiz-02-a"
question_number: 2
question_label: "2A"
points: 30
language: "id"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 2 Paket A.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 2 Paket A.pdf (p. 2)"
has_diagram: false
audit_notes:
  - "Rubric-only unit: no question paper exists. The Problem section is recovered from the question stem printed in the solution sheet."
  - "Paket A and Paket B are two quiz codes. Each packet is filed as its own paper."
  - "Academic year and term inferred from the printed date (27 Februari 2026) as 2025/2026 Even."
---

## Problem

Selidiki apakah barisan berikut konvergen atau divergen.

$$a_n = \frac{2026(-1)^n \ln(n+1)}{n}$$

## Hint

Bound the oscillating sign with $|a_n|$ and apply L'Hôpital to $\frac{\ln(n+1)}{n}$. If $|a_n|\to0$, the sequence itself converges to $0$.

## Solution

Taking absolute values,

$$|a_n| = \frac{2026\ln(n+1)}{n}.$$

As $n\to\infty$ both $\ln(n+1)$ and $n$ grow without bound, so L'Hôpital's rule applies:

$$\lim_{n\to\infty} \frac{2026\ln(n+1)}{n} = \lim_{n\to\infty} \frac{2026/(n+1)}{1} = 0.$$

Since $-|a_n| \le a_n \le |a_n|$ and both bounds converge to $0$, the squeeze theorem gives $\lim_{n\to\infty} a_n = 0$. The sequence converges to $0$.

## Rubric Notes

Point weight printed in the source: 30 points.

Official solution, transcribed from the solution sheet (math in KaTeX):

Tinjau bahwa

$$\lim_{n\to\infty}|a_n| = \lim_{n\to\infty} \frac{2026\ln(n+1)}{n}.$$

Karena limit ini berbentuk tak tentu, dengan L'Hôpital didapat

$$\lim_{n\to\infty}|a_n| = \lim_{n\to\infty} \frac{2026\cdot\frac{1}{n+1}}{1} = 0 \iff \lim_{n\to\infty}|a_n| = 0.$$

Menurut teorema, jika $\lim_{n\to\infty}|a_n| = 0$ maka $\lim_{n\to\infty} a_n = 0$, sehingga $a_n$ konvergen.
