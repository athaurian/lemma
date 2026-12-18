---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q078"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 78
question_label: "6.1 Exercise 78"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q078.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

Data are transmitted over the Internet in datagrams, which are structured blocks of bits. Each datagram contains header information organized into a maximum of 14 different fields (specifying many things, including the source and destination addresses) and a data area that contains the actual data that are transmitted. One of the 14 header fields is the header length field (denoted by HLEN), which is specified by the protocol to be 4 bits long and that specifies the header length in terms of 32-bit blocks of bits. For example, if HLEN = 0110, the header is made up of six 32-bit blocks. Another of the 14 header fields is the 16-bit-long total length field (denoted by TOTAL LENGTH), which specifies the length in bits of the entire datagram, including both the header fields and the data area. The length of the data area is the total length of the datagram minus the length of the header.

a) The largest possible value of TOTAL LENGTH (which is 16 bits long) determines the maximum total length in octets (blocks of 8 bits) of an Internet datagram. What is this value?

b) The largest possible value of HLEN (which is 4 bits long) determines the maximum total header length in 32-bit blocks. What is this value? What is the maximum total header length in octets?

c) The minimum (and most common) header length is 20 octets. What is the maximum total length in octets of the data area of an Internet datagram?

d) How many different strings of octets in the data area can be transmitted if the header length is 20 octets and the total length is as long as possible?

## Hint

A 16-bit field has $2^{16}$ values and a 4-bit field has $2^4$. Convert bits to octets by dividing by 8. For (d) each octet has 256 possible values.

## Solution

a) The largest 16-bit value is $2^{16} - 1 = 65{,}535$ bits, that is $\boxed{65{,}535}$ octets (since a length in octets is the field value, and the maximum total length is $65{,}535$ octets).

b) The largest 4-bit value is $\boxed{15}$, so the header has at most $15$ 32-bit blocks, that is $15 \cdot 4 = \boxed{60}$ octets ($15 \cdot 32 = 480$ bits).

c) With a 20-octet header the maximum data area is $65{,}535 - 20 = \boxed{65{,}515}$ octets.

d) Each of the $65{,}515$ octets has $256$ possible values, so there are $256^{65{,}515} = \boxed{2^{524{,}120}}$ different data areas.
