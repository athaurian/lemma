---
id: calc1-quiz-06-b-q02
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Kuis 6 Kalkulus 1 (Kode B)
paper_slug: calc1-quiz-06-b
question_number: 2
question_label: '2'
points: 30
language: id
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- calc_01/quizzes/solutions/solusi_rubrik_kuis_6_kode_b_v2.pdf (p. 3)
rubric_files:
- calc_01/quizzes/solutions/solusi_rubrik_kuis_6_kode_b_v2.pdf (pp. 3-5)
has_diagram: false
has_illegible: false
audit_notes:
- Rubric-only unit. The statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive.
- Academic year and term inferred from the printed date (13 Nov 2026), which falls in the 2026/2027 odd semester.
- The rubric on p. 4 contains an empty bullet with no text after the '3 poin' item for the half-angle identity. It was skipped.
duplicate_of: null
also_appeared_in:
- calc1-quiz-06-a-q02
---

## Problem

2. [30 poin] Tentukan hasil integral berikut dengan menggunakan substitusi trigonometri:

$$\int \frac{1}{(x^2+16)^2}\,dx$$

## Hint

With $x = 4 \tan\theta$ the denominator becomes $(16\sec^2\theta)^2$ and $dx = 4\sec^2\theta\,d\theta$, so the integral reduces to $\frac{1}{64}\int \cos^2\theta\,d\theta$. Use the half-angle identity, then read $\sin\theta$ and $\cos\theta$ off the right triangle with legs $x$ and $4$.

## Solution

Substitute

$$x = 4\tan\theta, \qquad dx = 4\sec^2\theta\,d\theta.$$

The denominator simplifies with $\tan^2\theta + 1 = \sec^2\theta$:

$$x^2 + 16 = 16\tan^2\theta + 16 = 16(\tan^2\theta + 1) = 16\sec^2\theta.$$

Substituting,

$$\int \frac{1}{(x^2+16)^2}\,dx = \int \frac{4\sec^2\theta}{(16\sec^2\theta)^2}\,d\theta = \int \frac{4}{256\sec^2\theta}\,d\theta = \frac{1}{64}\int \cos^2\theta\,d\theta.$$

Apply the half-angle identity $\cos^2\theta = \dfrac{1+\cos 2\theta}{2}$:

$$\frac{1}{64}\int \frac{1+\cos 2\theta}{2}\,d\theta = \frac{1}{128}\left(\theta + \frac{1}{2}\sin 2\theta\right) + C = \frac{1}{128}\left(\theta + \sin\theta\cos\theta\right) + C.$$

From $x = 4\tan\theta$,

$$\theta = \arctan\left(\frac{x}{4}\right), \qquad \sin\theta = \frac{x}{\sqrt{x^2+16}}, \qquad \cos\theta = \frac{4}{\sqrt{x^2+16}},$$

so $\sin\theta\cos\theta = \dfrac{4x}{x^2+16}$ and

$$\int \frac{1}{(x^2+16)^2}\,dx = \boxed{\frac{1}{128}\arctan\left(\frac{x}{4}\right) + \frac{x}{32(x^2+16)} + C}.$$

As a check, differentiating the result with SymPy reproduces the integrand $\dfrac{1}{(x^2+16)^2}$.

## Rubric Notes

Official solution (verbatim from the rubric, math in KaTeX):

- Gunakan Substitusi dengan $x = 4\tan\theta$, sehingga $dx = 4\sec^2\theta\,d\theta$
- $x^2 + 16 = 16\tan^2\theta + 16 = 16(\tan^2\theta + 1) = 16\sec^2\theta$
- $\int \dfrac{1}{(x^2+16)^2}\,dx = \int \dfrac{1}{(16\sec^2\theta)^2}\cdot 4\sec^2\theta\,d\theta$
- $= \int \dfrac{4}{256\sec^2\theta}\,d\theta = \dfrac{1}{64}\int \cos^2\theta\,d\theta = \dfrac{1}{64}\int \dfrac{1+\cos 2\theta}{2}\,d\theta$
- $= \dfrac{1}{128}\left(\theta + \dfrac{1}{2}\sin 2\theta\right) + C = \dfrac{1}{128}\left(\theta + \sin\theta\cos\theta\right) + C$
- $x = 4\tan\theta$, maka $\theta = \arctan\left(\dfrac{x}{4}\right)$, $\sin\theta = \dfrac{x}{\sqrt{x^2+16}}$, $\cos\theta = \dfrac{4}{\sqrt{x^2+16}}$
- $\int \dfrac{1}{(x^2+16)^2}\,dx = \dfrac{1}{128}\arctan\left(\dfrac{x}{4}\right) + \dfrac{x}{32(x^2+16)} + C$

Grading breakdown (verbatim, Indonesian):

- **Substitusi trigonometri (8)**
  - Max 8 poin jika memilih $x = 4\tan\theta$ dan menentukan $dx = 4\sec^2\theta\,d\theta$ dengan benar
  - 6 poin jika $x = 4\tan\theta$ tepat, tetapi ada kesalahan kecil pada $dx$ (misalnya faktor 4 hilang)
  - 4 poin jika memakai $x = \tan\theta$ (tanpa faktor 4), atau substitusi tepat tetapi lupa mengubah $dx$
  - 2 poin jika sudah berusaha memakai substitusi trigonometri, tetapi tidak tepat (misalnya $4\sin\theta$ atau $4\sec\theta$)
- **Penyederhanaan menjadi $\frac{1}{64}\int \cos^2\theta\,d\theta$ (8)**
  - Max 8 poin jika memakai $\tan^2\theta + 1 = \sec^2\theta$ sehingga $x^2+16 = 16\sec^2\theta$, lalu menyederhanakan sampai $\frac{1}{64}\int \cos^2\theta\,d\theta$
  - 7 poin diberikan jika $dx$ dari tahap sebelumnya salah, tetapi penyederhanaannya dikerjakan dengan benar
  - 6 poin jika identitas tepat, tetapi salah hitung koefisien atau salah pangkat
  - 4 poin jika identitas tepat, tetapi bentuk belum sederhana (misalnya masih $4\sec^2\theta/256\sec^4\theta$ dan tidak dilanjutkan)
  - 2 poin jika sudah berusaha menyederhanakan, tetapi identitas yang dipakai salah
- **Pengintegralan $\cos^2\theta$ (7)**
  - Max 7 poin jika memakai $\cos^2\theta = \frac{1+\cos 2\theta}{2}$ dan memperoleh $\frac{1}{128}\left(\theta + \frac{1}{2}\sin 2\theta\right) + C$
  - 7 poin tetap diberikan jika koefisien di depan integral salah dari tahap sebelumnya, tetapi pengintegralannya benar
  - 5 poin jika identitas setengah sudut tepat, tetapi $\int \cos 2\theta\,d\theta$ salah hitung (misalnya menjadi $\sin 2\theta$ atau $2\sin 2\theta$)
  - 3 poin jika identitas setengah sudut salah, tetapi pengintegralan dari bentuk yang diperoleh benar
  - 1 poin jika $\int \cos^2\theta$ dihitung dengan rumus yang salah
- **Kembali ke variabel x dan hasil akhir (7)**
  - Max 7 poin jika memakai segitiga atau identitas sehingga $\theta = \arctan(x/4)$ dan $\sin\theta\cos\theta = \frac{4x}{x^2+16}$, lalu memperoleh hasil yang tepat
  - 6 poin jika hasil akhir tepat, tetapi lupa $+C$
  - 5 poin jika salah hanya karena kesalahan dari tahap sebelumnya, tetapi pengembalian ke $x$ benar
  - 5 poin jika segitiga benar, tetapi salah menyederhanakan hasil (misalnya $\sin 2\theta = 2\sin\theta\cos\theta$ lupa faktor 2)
  - 4 poin jika segitiga atau nilai $\sin\theta / \cos\theta$ salah sehingga hasil dalam $x$ salah
  - 2 poin jika hasil masih dalam variabel $\theta$
- **Total:** 30

The official final answer was re-checked with SymPy: $\dfrac{d}{dx}\left[\dfrac{1}{128}\arctan\left(\dfrac{x}{4}\right) + \dfrac{x}{32(x^2+16)}\right] = \dfrac{1}{(x^2+16)^2}$.
