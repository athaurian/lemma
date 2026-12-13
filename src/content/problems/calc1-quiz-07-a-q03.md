---
id: "calc1-quiz-07-a-q03"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 7 Kalkulus 1 (Kode A, 14 Nov 2025)"
paper_slug: "calc1-quiz-07-a"
question_number: 3
question_label: "3"
points: 40
language: "id"
topics:
  - "integration-techniques"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/kuis_07_kode_a.pdf (p. 5)"
rubric_files:
  - "calc_01/quizzes/kuis_07_kode_a.pdf (pp. 6-8)"
has_diagram: false
has_illegible: true
audit_notes:
  - "The source PDF is the combined solution and rubric document, so the statement and the official rubric come from the same file."
  - "The dispatched rubric file solusi_rubrik_kuis_7_kode_a.pdf covers a different Quiz 7 paper (dated 20 Nov 2026, different problems) and was not used."
  - "Academic year and term inferred from the printed date 14 Nov 2025. The paper prints no academic year."
  - "The piecewise formula for f in the statement is an embedded raster image with no text layer. OCR of the image is unreliable, so the statement keeps an ILLEGIBLE marker and the two pieces are quoted in the Solution from the official solution: (x+2)e^{x+2} on [-2,0] and 1/sqrt(16-x^2) on [0,2]."
---

## Problem

3. [40 poin] Hitung $\int_{-2}^{2} f(x)\,dx$ jika diketahui

[ILLEGIBLE: kuis_07_kode_a.pdf, page 5 - the piecewise formula for f is an embedded image with no text layer]

## Hint

Split the integral at $x = 0$. On the left piece, substitute $p = x+2$ and integrate by parts. On the right piece, use the trigonometric substitution $x = 4\sin t$.

## Solution

The statement's formula is an embedded image. The two pieces of $f$ are quoted here from the official solution: $f(x) = (x+2)e^{x+2}$ on $[-2,0]$ and $f(x) = \dfrac{1}{\sqrt{16-x^2}}$ on $[0,2]$. Split the integral into two intervals:

$$\int_{-2}^{2} f(x)\,dx = \int_{-2}^{0} f(x)\,dx + \int_{0}^{2} f(x)\,dx.$$

**Left piece.** With $p = x+2$ and $dp = dx$, the bounds $x = -2$ and $x = 0$ become $p = 0$ and $p = 2$, and

$$\int_{-2}^{0} (x+2)e^{x+2}\,dx = \int_{0}^{2} p e^p\,dp.$$

Integrate by parts with $u = p$ and $dv = e^p\,dp$, with $du = dp$ and $v = e^p$:

$$\int_{0}^{2} p e^p\,dp = \left[p e^p\right]_{0}^{2} - \int_{0}^{2} e^p\,dp = \left[p e^p\right]_{0}^{2} - \left[e^p\right]_{0}^{2} = \left(2e^2 - 0\right) - \left(e^2 - 1\right) = e^2 + 1.$$

**Right piece.** With $x = 4\sin t$ and $dx = 4\cos t\,dt$, the bounds $x = 0$ and $x = 2$ become $t = 0$ and $t = \pi/6$:

$$\int_{0}^{2} \frac{1}{\sqrt{16-x^2}}\,dx = \int_{0}^{\pi/6} \frac{1}{\sqrt{16-16\sin^2 t}}\,4\cos t\,dt = \int_{0}^{\pi/6} \frac{1}{4\cos t}\,4\cos t\,dt = \int_{0}^{\pi/6} dt = \frac{\pi}{6}.$$

Adding both pieces,

$$\int_{-2}^{2} f(x)\,dx = \boxed{e^2 + 1 + \frac{\pi}{6}} \approx 8.9127.$$

## Rubric Notes

Point weight printed in the source: 40 points. The rubric has separate point scales for the interval split, the left integral, and the right integral (trigonometric substitution or lookup table).

Official solution (from the source PDF, math in KaTeX):
- Pecah integral jadi 2 interval: $\int_{-2}^{2} f(x)\,dx = \int_{-2}^{0} f(x)\,dx + \int_{0}^{2} f(x)\,dx$
- Untuk yang kiri: $\int_{-2}^{0} f(x)\,dx = \int_{-2}^{0} (x+2)e^{x+2}\,dx$. Substitusi dulu dengan $p = x+2$, $dp = dx$: $\int_{-2}^{0} (x+2)e^{x+2}\,dx = \int_{-2+2}^{0+2} p e^p\,dp$
- Menggunakan pengintegralan parsial, misal $u = p$ sehingga $du = dp$, misal $dv = e^p\,dp$ sehingga $v = e^p$
- $\int_{0}^{2} p e^p\,dp = \left[p e^p\right]_0^2 - \int_0^2 e^p\,dp = \left[p e^p\right]_0^2 - \left[e^p\right]_0^2 = \left[(2e^2 - 0e^0) - (e^2 - e^0)\right] = \left[2e^2 - 0 - e^2 + 1\right] = e^2 + 1$
- Untuk yang kanan: $\int_0^2 f(x)\,dx = \int_0^2 \frac{1}{\sqrt{16-x^2}}\,dx$. Menggunakan substitusi trigonometri (bisa juga menggunakan lookup table): $x = 4\sin t$ sehingga $dx = 4\cos t$
- Untuk interval bawah, $0 = 4\sin t \Rightarrow \sin t = 0$, maka $t = 0$. Untuk interval atas, $2 = 4\sin t \Rightarrow \sin t = 1/2$, maka $t = \pi/6$
- $\int_0^2 \frac{1}{\sqrt{16-x^2}}\,dx = \int_0^{\pi/6} \frac{1}{\sqrt{16-16\sin^2 t}}\,4\cos t\,dt = \int_0^{\pi/6} \frac{1}{\sqrt{16(1-\sin^2 t)}}\,4\cos t\,dt = \int_0^{\pi/6} \frac{1}{4\cos t}\,4\cos t\,dt = \int_0^{\pi/6} 1\,dt = \left[t\right]_0^{\pi/6} = \pi/6 - 0 = \pi/6$
- Sehingga penjumlahan integral kiri dan kanan: $\int_{-2}^{2} f(x)\,dx = \int_{-2}^{0} (x+2)e^{x+2}\,dx + \int_0^2 \frac{1}{\sqrt{16-x^2}}\,dx = e^2 + 1 + \pi/6$

Rubrik (verbatim):
- Pecahan interval:
  - Max 6 poin jika pemilihan interval tepat yakni $[-2,0]$ dan $[0,2]$ serta fungsi yang dipakai di masing-masing interval tepat
  - 4 poin jika pemilihan interval tepat tapi fungsi yang dipilih tertukar di masing-masing interval
  - 3 poin jika pemilihan interval salah tapi pemilihan fungsi tepat (kiri kanan tepat)
- Integral interval kiri:
  - Substitusi:
    - Max 6 poin jika melakukan substitusi dengan tepat dan mengubah interval dengan tepat
    - 4 poin jika substitusi $x$ dan interval dengan benar tapi tidak mengubah nilai $dx$
    - 2 poin jika substitusi dengan benar tapi tidak mengubah nilai interval
  - Rumus Parsial:
    - Max 6 poin jika memilih $u$ dan $v$ dengan tepat dan rumus hasil parsial tepat
    - 3 poin jika pemilihan $u$ dan $v$ benar tapi hasil transformasi parsial tidak tepat
  - Hasil integral dengan nilai interval:
    - Max 5 poin jika hasil integral benar dan ketika dimasukkan nilai interval tepat
    - 3.5 poin jika integral benar tapi salah hitung ketika memasuki nilai interval
    - 3 poin jika integral benar tapi tidak memasukan nilai interval
    - 1.5 poin jika hasil integral salah tapi ketika dimasukkan nilai interval sesuai
    - 1 poin jika hasil integral salah dan salah memasukan nilai interval
- Integral interval kanan:
  - Jika menggunakan Substitusi trigonometri:
    - Pemilihan substitusi:
      - Max 6 poin jika benar memilih $x = 4\sin t$ dan interval disubstitusi dengan benar
      - 4 poin jika benar memilih nilai $x$ tapi tidak mengubah nilai interval
      - 3 poin jika salah memilih substitusi (misal $4\cos t$) tapi interval nya sesuai
      - 1.5 poin jika salah memilih substitusi dan juga tidak ubah nilai interval
    - Transformasi bentuk fungsi:
      - Max 6 poin jika berhasil mengubah bentuk ke $1\,dt$
      - 4 poin jika penyebut sudah diubah ke $4\cos t$ tapi lupa ubah $dx$ ke $dt$
      - 2 poin jika tidak berhasil mengubah bentuk penyebut jadi $4\cos t$
    - Hasil integral dengan nilai interval:
      - Max 5 poin jika hasil integral benar yakni $t$ dan memasukan nilai interval dengan benar
      - 3.5 poin jika integral benar tapi salah hitung ketika memasuki nilai interval
      - 3 poin jika integral benar tapi tidak memasukan nilai interval
  - Jika menggunakan lookup table:
    - Pemilihan rumus:
      - Max 6 poin jika benar mengidentifikasi 16 sebagai $a^2$ dan memilih $a$ sebagai 4
      - 3 poin jika salah memilih nilai $a$
    - Transformasi bentuk fungsi:
      - Max 6 poin jika benar mengikuti rumus yakni jadi $\arcsin(x/a)$
      - 4 poin jika benar $\arcsin$ tapi bukan $x/a$ (misal malah $a/x$)
      - 3 poin jika salah menggunakan rumus integral (misal malah $\arctan$ atau $\operatorname{arcsec}$)
    - Hasil integral dengan nilai interval:
      - Max 5 poin jika benar menghitung $\arcsin$ dengan benar dan hasil pengurangan benar
      - 3.5 poin jika perhitungan $\arcsin$ benar tapi salah hitung pengurangan
      - 2 poin jika perhitungan $\arcsin$ salah
