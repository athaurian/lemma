---
id: "dm2-quiz-02-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz Discrete Mathematics 2 - 02"
paper_slug: "dm2-quiz-02"
question_number: 2
question_label: "2"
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
  - "The rubric evaluates f(1,3) = 2 by treating f(n,k) as 0 for n < 0, which keeps the frog on non-negative positions. Counting unrestricted paths on the number line gives 3."
---

## Problem

2. Terdapat seekor katak yang hanya bisa melompat satu langkah ke kanan atau satu langkah ke kiri pada garis bilangan. $f(n,k)$ merupakan jumlah cara bergerak dari posisi 0 ke posisi $n$ tepat dalam $k$ langkah. Dengan asumsi nilai $n$ dan $k$ tidak pernah negatif dan pergerakan katak dimulai dari posisi 0, cari relasi rekurensi untuk $f(n,k)$ dan gunakan untuk menemukan $f(1,3)$.

Petunjuk: Untuk bergerak dari posisi 0 ke posisi $n$ tepat dalam $k$ langkah, katak harus bergerak ke posisi $n-1$ atau $n+1$ dalam $k-1$ langkah. Sebagai contoh, untuk bergerak dari posisi 0 ke posisi 10 dalam 15 langkah, katak dapat bergerak ke posisi 9 dalam 14 langkah kemudian dilanjutkan 1 lompatan ke kanan, atau bergerak ke posisi 11 dalam 14 langkah kemudian dilanjutkan 1 lompatan ke kiri.

## Hint

Condition on the last jump: a path that ends at $n$ comes either from $n-1$ (a jump right) or from $n+1$ (a jump left), one step earlier.

## Solution

A path from 0 to $n$ in exactly $k$ steps ends with a jump from $n-1$ to the right or from $n+1$ to the left, so

$$f(n,k) = f(n-1,k-1) + f(n+1,k-1),$$

with $f(0,0) = 1$ and $f(n,0) = 0$ for $n \neq 0$. Then

$$
\begin{aligned}
f(1,3) &= f(0,2) + f(2,2)\\
&= (f(-1,1) + f(1,1)) + (f(1,1) + f(3,1)).
\end{aligned}
$$

Here $f(1,1) = f(0,0) + f(2,0) = 1$. The rubric sets $f(n,k) = 0$ for $n < 0$, which gives $(0 + 1) + (1 + 0) = 2$. Without that boundary convention $f(-1,1) = 1$ and the count would be 3, so the answer 2 relies on the frog never standing on a negative position.

## Rubric Notes

Official solution, verbatim (math in KaTeX):

2. Relasi rekurensi untuk $f(n,k)$ adalah:

$$f(n,k) = f(n-1,k-1) + f(n+1,k-1)$$

dengan asumsi nilai $n$ dan $k$ tidak pernah negatif dan pergerakan katak dimulai dari posisi 0.

Pada dasarnya, untuk bergerak dari posisi 0 ke posisi $n$ tepat dalam $k$ langkah, katak harus bergerak ke posisi $n-1$ atau $n+1$ dalam $k-1$ langkah. Oleh karena itu, kita dapat menghitung jumlah cara bergerak dari posisi 0 ke posisi $n$ tepat dalam $k$ langkah dengan menghitung jumlah cara bergerak dari posisi $n-1$ dalam $k-1$ langkah atau dari posisi $n+1$ dalam $k-1$ langkah.

Untuk menemukan $f(1,3)$, kita dapat menggunakan relasi rekurensi di atas:

$$
\begin{aligned}
f(1,3) &= f(0,2) + f(2,2)\\
&= (f(-1,1) + f(1,1)) + (f(1,1) + f(3,1))\\
&= (0 + 1) + (1 + 0)\\
&= 2
\end{aligned}
$$

Karena kita tidak dapat bergerak ke posisi negatif, maka nilai $f(-1,1)$ dan $f(3,1)$ dianggap sebagai 0. Oleh karena itu, $f(1,3)$ sama dengan 2. Artinya, ada dua cara bagi katak untuk bergerak dari posisi 0 ke posisi 1 tepat dalam 3 langkah.
