---
id: calc1-quiz-06-a-q02
course: calc1
academic_year: 2026/2027
term: Odd
assessment_type: quiz
assessment_title: Kuis 6 Kalkulus 1 (Kode A)
paper_slug: calc1-quiz-06-a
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
rubric_typo_suspected: true
source_files:
- calc_01/quizzes/solutions/solusi_rubrik_kuis_6_kode_a_v2.pdf (p. 3)
rubric_files:
- calc_01/quizzes/solutions/solusi_rubrik_kuis_6_kode_a_v2.pdf (p. 3-5)
has_diagram: false
has_illegible: false
audit_notes:
- 'Rubric-only unit: the statement was recovered from the solution PDF, which restates it. No separate problem sheet exists in the archive.'
- Academic year and term inferred from the printed date (13 Nov 2026), which falls in the 2026/2027 odd semester.
- The rubric's worked solution prints 81 sec²θ where (9 sec²θ)² = 81 sec⁴θ. The simplification that follows is only valid with sec⁴θ.
duplicate_of: calc1-quiz-06-b-q02
also_appeared_in:
- calc1-quiz-06-b-q02
---

## Problem

2. [30 poin] Tentukan hasil integral berikut dengan menggunakan substitusi trigonometri:

$$\int \frac{1}{(x^2+9)^2}\,dx$$

## Hint

Use $x = 3\tan\theta$, so that $x^2+9 = 9\sec^2\theta$ and the squared denominator collapses to a power of secant. Then apply the half-angle identity $\cos^2\theta = \dfrac{1+\cos 2\theta}{2}$.

## Solution

Let $x = 3\tan\theta$. Then $dx = 3\sec^2\theta \, d\theta$ and

$$x^2 + 9 = 9\tan^2\theta + 9 = 9(\tan^2\theta + 1) = 9\sec^2\theta.$$

Substituting,

$$\int \frac{dx}{(x^2+9)^2} = \int \frac{3\sec^2\theta}{(9\sec^2\theta)^2}\,d\theta = \int \frac{3\sec^2\theta}{81\sec^4\theta}\,d\theta = \frac{1}{27}\int \cos^2\theta \, d\theta.$$

Using $\cos^2\theta = \dfrac{1+\cos 2\theta}{2}$,

$$\frac{1}{27}\int \cos^2\theta \, d\theta = \frac{1}{54}\left(\theta + \frac{\sin 2\theta}{2}\right) + C = \frac{1}{54}(\theta + \sin\theta\cos\theta) + C.$$

From $x = 3\tan\theta$, $\theta = \arctan\left(\dfrac{x}{3}\right)$. A right triangle with opposite side $x$ and adjacent side $3$ has hypotenuse $\sqrt{x^2+9}$, so

$$\sin\theta = \frac{x}{\sqrt{x^2+9}}, \qquad \cos\theta = \frac{3}{\sqrt{x^2+9}}, \qquad \sin\theta\cos\theta = \frac{3x}{x^2+9}.$$

Substituting these expressions back,

$$\int \frac{dx}{(x^2+9)^2} = \boxed{\frac{1}{54}\arctan\left(\frac{x}{3}\right) + \frac{x}{18(x^2+9)} + C}.$$

## Rubric Notes

Official answer (verbatim from the rubric, math in KaTeX):

- Gunakan Substitusi dengan $x = 3\tan\theta$, sehingga $dx = 3\sec^2\theta \, d\theta$
- $x^2 + 9 = 9\tan^2\theta + 9 = 9(\tan^2\theta + 1) = 9\sec^2\theta$
- $\int \dfrac{1}{(x^2+9)^2}\,dx = \int \dfrac{3\sec^2\theta}{81\sec^2\theta}\,d\theta = \dfrac{1}{27}\int \cos^2\theta \, d\theta = \dfrac{1}{27}\int \dfrac{1+\cos 2\theta}{2}\,d\theta$
- $= \dfrac{1}{54}\left(\theta + \dfrac{1}{2}\sin 2\theta\right) + C = \dfrac{1}{54}(\theta + \sin\theta\cos\theta) + C$
- $\theta = \arctan\left(\dfrac{x}{3}\right)$, $\sin\theta = \dfrac{x}{\sqrt{x^2+9}}$, $\cos\theta = \dfrac{3}{\sqrt{x^2+9}}$
- $\int \dfrac{1}{(x^2+9)^2}\,dx = \dfrac{1}{54}\arctan\left(\dfrac{x}{3}\right) + \dfrac{x}{18(x^2+9)} + C$

[Verification Note: the rubric prints $81\sec^2\theta$ in the denominator, but $(9\sec^2\theta)^2 = 81\sec^4\theta$. The step $\frac{3\sec^2\theta}{81\sec^4\theta} = \frac{1}{27}\cos^2\theta$ is correct with $\sec^4\theta$, and the rubric's own grading criteria below refer to $81\sec^4\theta$. The final answer is correct and was confirmed with SymPy.]

Grading breakdown (verbatim, Indonesian):

- **Substitusi trigonometri (8)**
  - Max 8 poin jika memilih $x = 3\tan\theta$ dan menentukan $dx = 3\sec^2\theta \, d\theta$ dengan benar
  - 6 poin jika $x = 3\tan\theta$ tepat, tetapi ada kesalahan kecil pada $dx$ (misalnya faktor 3 hilang)
  - 4 poin jika memakai $x = \tan\theta$ (tanpa faktor 3), atau substitusi tepat tetapi lupa mengubah $dx$
  - 2 poin jika sudah berusaha memakai substitusi trigonometri, tetapi tidak tepat (misalnya $3\sin\theta$ atau $3\sec\theta$)
- **Penyederhanaan menjadi $\frac{1}{27}\int \cos^2\theta \, d\theta$ (8)**
  - Max 8 poin jika memakai $\tan^2\theta + 1 = \sec^2\theta$ sehingga $x^2 + 9 = 9\sec^2\theta$, lalu menyederhanakan sampai $(1/27)\int \cos^2\theta \, d\theta$
  - 7 poin diberikan jika $dx$ dari tahap sebelumnya salah, tetapi penyederhanaannya dikerjakan dengan benar
  - 6 poin jika identitas tepat, tetapi salah hitung koefisien atau salah pangkat
  - 4 poin jika identitas tepat, tetapi bentuk belum sederhana (misalnya masih $3\sec^2\theta / 81\sec^4\theta$ dan tidak dilanjutkan)
  - 2 poin jika sudah berusaha menyederhanakan, tetapi identitas yang dipakai salah
- **Pengintegralan $\cos^2\theta$ (7)**
  - Max 7 poin jika memakai $\cos^2\theta = (1 + \cos 2\theta)/2$ dan memperoleh $(1/54)(\theta + \frac{1}{2}\sin 2\theta) + C$
  - 7 poin tetap diberikan jika koefisien di depan integral salah dari tahap sebelumnya, tetapi pengintegralannya benar
  - 5 poin jika identitas setengah sudut tepat, tetapi $\int \cos 2\theta \, d\theta$ salah hitung (misalnya menjadi $\sin 2\theta$ atau $2\sin 2\theta$)
  - 3 poin jika identitas setengah sudut salah, tetapi pengintegralan dari bentuk yang diperoleh benar
  - 1 poin jika $\int \cos^2\theta$ dihitung dengan rumus yang salah
- **Kembali ke variabel x dan hasil akhir (7)**
  - Max 7 poin jika memakai segitiga atau identitas sehingga $\theta = \arctan(x/3)$ dan $\sin\theta\cos\theta = 3x/(x^2+9)$, lalu memperoleh hasil yang tepat
  - 6 poin jika hasil akhir tepat, tetapi lupa $+C$
  - 5 poin jika salah hanya karena kesalahan dari tahap sebelumnya, tetapi pengembalian ke $x$ benar
  - 5 poin jika segitiga benar, tetapi salah menyederhanakan hasil (misalnya $\sin 2\theta = 2\sin\theta\cos\theta$ lupa faktor 2)
  - 4 poin jika segitiga atau nilai $\sin\theta$ / $\cos\theta$ salah sehingga hasil dalam $x$ salah
  - 2 poin jika hasil masih dalam variabel $\theta$
- **Total:** 30
