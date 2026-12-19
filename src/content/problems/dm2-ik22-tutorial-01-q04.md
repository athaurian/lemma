---
id: "dm2-ik22-tutorial-01-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tutorial 1 - Discrete Mathematics 2 (ik-22)"
paper_slug: "dm2-ik22-tutorial-01"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-ik22-tutorial-01-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Soal dan Pembahasan Tutorial 1.pdf (pp. 4-5)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Tutorial/Soal dan Pembahasan Tutorial 1.pdf (p. 5)"
has_diagram: false
has_illegible: true
audit_notes:
  - "The paper prints no academic year or term, so both are Unknown."
  - "The official solution on page 5 is a handwritten scan. The page has no text layer and no text spans, and its OCR output is unreliable, so the rubric could not be transcribed. The answer 86 is computed and checked by the verification script."
---

## Problem

Seorang dosen akan menginput nilai 5 orang mahasiswa yang mengikuti ujian susulan. Nilai-nilai tersebut secara tidak berurutan adalah 77, 82, 86, 88, 97. Saat menginput nilai, dosen tersebut menyadari bahwa setelah menginput satu data ke dalam sistem, rata-rata nilai mahasiswa selalu berupa bilangan bulat. Nilai apa yang terakhir diinput oleh dosen tersebut?

## Hint

After the $k$-th score is entered, the running sum must be divisible by $k$. The total is $430$, so if $d$ is the last score, $4 \mid (430 - d)$, which already narrows $d$ to two candidates. The conditions for $k = 2$ and $k = 3$ rule one of them out.

## Solution

Let $d$ be the last score entered and $S_k$ the sum of the first $k$ entered scores. The condition is $k \mid S_k$ for every $k = 1, \dots, 5$.

The total is fixed:

$$S_5 = 77 + 82 + 86 + 88 + 97 = 430.$$

Since $S_4 = 430 - d$ must be divisible by $4$ and $430 \equiv 2 \pmod 4$, the last score satisfies $d \equiv 2 \pmod 4$. Among the five scores, only $82$ and $86$ have this property.

Suppose $d = 82$. The first four scores are then $77, 86, 88, 97$. For $2 \mid S_2$ the first two scores need the same parity, so they are $77, 97$ or $86, 88$, and in both cases $S_2 = 174 \equiv 0 \pmod 3$. Then $3 \mid S_3$ would require the third score to be $0 \pmod 3$, but the remaining scores are $86 \equiv 2$ and $88 \equiv 1$ in the first case, and $77 \equiv 2$ and $97 \equiv 1$ in the second. Neither works, so $d \neq 82$.

Hence $d = 86$. One valid order is $82, 88, 97, 77, 86$, whose running sums are

$$82, \quad 82 + 88 = 170, \quad 170 + 97 = 267, \quad 267 + 77 = 344, \quad 344 + 86 = 430,$$

with integer averages at each step, the last one being $430/5 = 86$.

The exhaustive search in `pipeline/verify/dm2-ik22-tutorial-01-q04.py` over all $5! = 120$ orders confirms that exactly two orders satisfy the condition, and both end with $86$.

## Rubric Notes

[ILLEGIBLE: Soal dan Pembahasan Tutorial 1.pdf, page 5 - the official solution is a handwritten scan with no text layer, and its OCR output is unreliable, so it could not be transcribed]

The OCR output of the page is fragmentary. Readable numbers in it include $344$ and $430$, and one line's readable words are `terakhir yang diinput adalah 86`. The fragments were not cross-checked against text spans because the page has none. They agree with the computed answer, but they are not a verified transcription of the rubric.
