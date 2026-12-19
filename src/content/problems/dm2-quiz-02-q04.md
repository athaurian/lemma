---
id: "dm2-quiz-02-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz Discrete Mathematics 2 - 02"
paper_slug: "dm2-quiz-02"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 1)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 1)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 2)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 2.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no exam paper is archived. The Problem section is recovered verbatim from the statement restated at the top of the solution file."
  - "Academic year and term are not printed in the file, so both are Unknown."
  - "The radical signs over n are drawn glyphs missing from the text layer. The page render shows f(n) = 2f(sqrt n) + log n, matching the rubric's f(16) = 2f(sqrt 16) + log 16 = 2f(4) + log 16."
---

## Problem

4. Asumsikan bahwa $f$ memenuhi relasi rekurensi $f(n) = 2f(\sqrt{n}) + \log n$, $n$ adalah bilangan kuadrat sempurna yang lebih besar dari 1 dan $f(2) = 1$. log nya basis 2 $\to$ $\log 8 = \log_2 8$ (log dari 8 basis 2)

Tentukan $f(16)$!

## Hint

Both $16$ and $4$ are perfect squares, so apply the recurrence at $n = 16$ and then at $n = 4$, using $f(2) = 1$ and $\log_2 16 = 4$.

## Solution

Since $16 = 4^2$, $4 = 2^2$, and $\log$ is base 2,

$$f(16) = 2f(4) + \log_2 16 = 2f(4) + 4.$$

For $f(4)$,

$$f(4) = 2f(2) + \log_2 4 = 2 \cdot 1 + 2 = 4.$$

Therefore $f(16) = 2 \cdot 4 + 4 = 12$.

## Rubric Notes

Official solution, verbatim (math in KaTeX, the radicals restored from the page render):

4. Untuk mencari $f(16)$, kita perlu menggunakan relasi rekurensi $f(n) = 2f(\sqrt{n}) + \log n$. Namun, sebelumnya, kita perlu menghitung nilai-nilai $f$ untuk bilangan kuadrat sempurna yang lebih kecil dari 16.

$$
\begin{aligned}
f(16) &= 2f(\sqrt{16}) + \log 16\\
&= 2f(4) + \log 16\\
&= 2[2f(\sqrt{4}) + \log 4] + \log 16\\
&= 2[2f(2) + \log 4] + \log 16\\
&= 2(2 \cdot 1 + 2) + 4\\
&= 2(4) + 4\\
&= 8 + 4\\
&= 12
\end{aligned}
$$
