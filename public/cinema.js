(() => {
const view = $('#view'), persp = $('#persp'), cam = $('#cam'), stage = $('#stage'), joy = $('#joy'), sit = $('#sit');
const canvas = document.createElement('canvas'), tags = document.createElement('div');
canvas.hidden = true; tags.id = 'tags';
view.insertBefore(canvas, joy); view.insertBefore(tags, joy);
const logo = new Image(); logo.src = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCAEYAgADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD4yooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKXFACUUoFFACUUpoxQAlFFFABRRRQAUUUUAFFFFABRRS4oASiloxQAlFLiigBKKXFJQAUUUUAFFFFABRRRQAUUUUAFFFFABRS4ooASiiigAooooAKKKKACip47W4kTekT7P7xGB+Z4prRKv35U+i8/8A1qAIqKcdv8OfxptABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABSiilFABigUuKkVaAGBa1vCXhzV/FWv2mg6DYS32o3b7IYYxyT3JPQKBySeAKk8K6FqniLXrPRNGsZb2/vJBHBDGOWJ/kB1JPAAJNfoX+zx8G9J+FWgmV/KvfEl6gF/egZCDr5MWeiA9T1Y8nsAAfBXxj8CXHw38e3XhG7vY725tLe3eeWNcJvkhWRgueSAWwD3xnArjTXtn7abmT9onxFkf8sbP/wBJo68UYYoAaaSlooASiiloASiloFABRiloxQAlLinAU7btPPFAEYFFTbQRwR+dMwM9R+dADKMVKYwBncPzpvy9MigCPFFPOPUfnSceooAbiincHuKTgUAJRijBpaAExRilxS49qAExSU8KacIyaAI8UYqYIemKcsDHnFAFfFLtq7DZyzSLDBE80rcLHGpZmPsBya7Ow+EvjZ7JdQ1XTIvDtgwyLrXLlLFGHqokIdv+AqaAPP8AFG2u4l0XwBpL41PxXea5OvWDRLQpFn08+fb+YjaoLjxXo1h8vhzwXpVqR0uNSZtQn+vz4i/KOgDmtL0jVNUcppmnXd4w6+RCz4+pA4q63h9rX/kK6lp1gR1QziaT/vmPdg/XFJrPirxDrEYi1LV7qaAcLAG2Qr9I1wo/AVjMc9qANSVdCtv9V9tv2H8T4gQ/gNzEfiKhbVHXi2tbW1HrHHlv++myf1qhmkoAkmmlmbdLK8h9WYmo6KKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAClAoxxSigAApwFCipUjoAETNbXhjQNR1/WLXSNIspr2/upBHBBEuWdj/AE7k9AOTSeHNFv8AW9WtdL0uzmvL26kEUEES5Z2PQCv0D/Zz+DOmfDDRhfXyw3fii7jxdXI+ZbdT/wAsYj6f3m/iPtigCT9nX4NaX8L9BFxdpBeeJryMfbLsDIiU/wDLGI9lHc9WPtgV6o33uKkYjFMJApjPzy/bVIH7Q/iDaOfIs/8A0mjrxJs17Z+2pz+0R4gx/wA8LP8A9Jo68TakIbSUpooASiloAoATmlxSgU5VzQAgWnqhHJqSOInoK95/Z2/Z71b4gPDr3iJZ9L8KhshwNs19j+GLPRfWQ8emT0AOJ+Cvwi8R/FHWPs+lJ9l0yBh9t1KVT5UA9B/fc9lH1OBzX3H4H+D/AMPfCHh+HR7bwzpmpbPmlvNSs47ieZ+7Espx7KMAfrXZ+H9C0jw3oltomg2EGn6darthghXCr6k9yT3J5PerTnPWnYZzj+C/Ba/c8G+GQPbSLf8A+IqNvCHg/H/In+Gh/wBwi3/+IroXIHpVWbmgDAk8MeE14HhHw1/4KLf/AOIqnceF/CfJ/wCES8Nj/uEW/wD8RW/MapytgYpgYT+HfDCjA8KeHMf9gi3/APiKp3OheHACF8L+HVHtpFv/APEVtTMS21QTXgHxu+PdhonnaF4Jlhv9VGUn1Hh4LY+kY6SOPX7o/wBrsAdD8VfGHw++HlmRe+HtBvNVlTdb6bDptuHb0aQ7P3ae55PYHqPkHxl4hvfFGvzateW1jas/CQWVskEMSdlVVA9epyT3NUtTv7vUb6a9v7ma6up3LyzTOWeRj1JJ6mqwzUt3ENpVXNSRxlj0qXytpGe9AEIQmnrCT2r0T4f/AAh+IPjNkOh+Fb+SBv8Al6uE8iAe+98A/hmvaLL9mrw/4Us0v/iv8R9I0OLGTa2jBpW9gz4JP+6hoA+Xbe1Mn1rq/CPw+8W+KJRH4f8ADep6nk4329uzIPq/3R+Jr228+IH7Pnw/+XwP8P5vFmox8Lf6yxEWf7wVwSfwRa4vxv8AtJ/ErxFbNZW2qxeHtPxtW10iLyAF9N/L/kR9KALLfs9XuhwLefEbxn4b8F25APk3NwLi6Yf7MUfX8DUEt98AvCUezT9J8Q+P71f+Wt/N/Z9kT6hE/eEexrxvUdTub24e4up5J5nOXkkcs7H3J5NUmkYjrQB6hq3xt8WLE9n4UtdF8F2LceVoNikEhH+1McyH/voV5zqmqX2o3b3eoXtze3LnLTXErSO31ZiTVEtTSc0AKWOaaTSdaKAA0UlFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUtJS0AKKUDPakp60APjTnmtfQ9PuNS1C30+xtZbu7uZFihgiXc8jk4CgdyazYYy54r70/ZR+DWneCvD1n4v1dYbzxHqVsssLDlLKGRQQqf7ZUjc3boO5IBs/s2/Bmz+G2kjVdVjiufFF3HiaQYZbND1ijPr/ebv0HHX2Me9Rh6Mk0xkpYYpnWkGadnFMD89P20hj9ofxB/wBcLP8A9Jo68TbrXtv7afP7Q+v/APXCz/8ASaOvE2HNSIjop1AGaAEpQDTgpqWNM0ARquat29s0pAQZJIAAGSTWl4e0K/1zU7fTNKs572+uXEcMECFndj2AFfb/AOzl+ztYeA/s/iXxYsGo+JcB4YR88Fgfbs8n+10H8PrQB5/+zh+zPI/2bxX8SbRki4ks9FkGC/cPceg9I+p/i9K+t8JHGkcaKiIoVUVQAoHQADoBU7Nk89ahcZ5FMZC+TVeQYHNWJDgVXck0xkD4qvMw7VPKQOlUp888UAV5sHnFYviLVtN0PS7jVdXvYLGxt13TTzNtVf8AEnsBye1ZHxT+I3hv4d6P9v1+6JmlB+y2URBnuSP7o7L6seB7nivif4s/EvxD8SdU+0arOILCJybTToWPkwD1/wBp8dWPPpgcUXsI6344/HbUfFzXGh+FjPpugNlJZT8txeD/AGsfcQ/3R17nsPEufSug8J+C/FXi2++xeF9Bv9Vlz832eEsqf7zfdUfUivoL4dfsla3diO58ca5BpcZGWs7ACef6Fz8i/huqdxHy6BzjpXongH4NfEXxskcug+GLxrV+l5cjyLfHrvfG7/gOa+m7r/hmr4L/AHIrHVNbh/hGNRvNw9Sf3cR/75rzX4hftceLdQMlr4N0u20G2xtW5nxcXOPbI2J+R+tAHQ+GP2UdH8P2A1n4peOrWxs0G6SK0dYox7GeX+i1fm+Kf7OPwxUxeAvCUfiPU4+BdmLI3Dv58wLf98LivlPxV4q8QeKr433iLWr/AFW5P/LS6naQj6A8AewxWJux0NAHunxE/aZ+JnidpIbDUovDli3Ah00bZMehlbL/AJbfpXjV5qt7d3L3V5dz3VxIcvLNIXdj7sck1Q3mmk0AWHuGbqaiLetMpCTQA4tSE5pKSgBaQ0UUAFJRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABSikpRQAop6cmmCnqcUAXbVggJ9q/UP4eOX8AeHCT/zCbT/ANEpX5bQ5Jr9Rfh+wXwB4cA/6BFp/wCiUpoaOjBA70u+qyvmnq2KYywHNKDmogRTg1AH5+ftpLj9obxB/wBcLP8A9Jo68TY17V+2exb9obxB/wBcLP8A9Jo68WIqSRoGaULSgVJEvPIoAWJc9a6/4deBde8d+IIND8OWD3d3Jyx6Rwp3eRuiqPX8Bk8V0PwQ+EXiH4pa0bXSo/sunQEfbdSlQ+VAPQf33I6KPxwOa+/fhd8PfDfw28NJonhy12hsNc3UmDNdP/edv5AcDtQBznwJ+DPh74V6X5kGzUNfnj23epOnPvHEP4E/U9/Qemls8UbqRqBjHANQudtSMSDVe5mhhgknuJY4YYxueSRgqKPUk8AfWmA12zUEiljtUEk9ABXjXxN/aR8A+FxLa6LK/ifUVyNlkwW3U/7Ux4P/AAANXzV4x+O3xX+IWof2Npk1xYQXJ2JpuiRuJJB6M4zI/wCYHtRcD6x+JPxc8CeBfMh1rW45b9B/x4Wf7+4z6FQcJ/wIivnHx5+1R4n1N3tfCWlwaFbsdq3EwFxct9MjYp+gJ96l+HX7MXirWljvvGN7F4dtXO424AnvHB9QDtQ/7xJ9q998P+AvhN8JNI/tp7XTtPMI+bV9WkEk5PohYcH/AGY1BpagfL3hv4M/Ff4q6j/buspdWsdwAW1PXJWVnXtsQ5dh6AAL7ivb/CX7Nfw18FWH9teMtROseQN0s2oSi1skP+7nn/gTHPpXL/FD9rG3tnlsvh/pJu5OQNS1FSEz6pFnJ+rEf7tfNXjbx54u8a3323xTrt5qcgP7tJXxHF7Igwq/gBQI+tfGf7UPgHwbYnRPAWkJq5hG2NbeMWlih9sAFvwUZ9a+c/iX8c/iJ48WS31HXHsdPf8A5cdPHkQ49Gwdz/8AAia8xZsmm0AOB29DQWzTTRQAuaM5pM0UALRSUlAC0ZpKKAFpKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigBaBSUooAUU4U2nLQBPD3+lfp98P2x4C8Ogn/mEWn/olK/L+M9fpX6b+Amx4F8PDOcaTaf8AohKaGjpVbvmpA3AqojipFemMtK1PVulVQ49alR6APgT9s3H/AA0N4gx/zxs//SaOvGSOa9m/bLJb9oXXyB/yws//AEmjrxwK3XFSSESZPAr3X9nT4Car8SJ49Y1gTaX4Wjf57nGJLsjqkIP5F+g7ZPFdZ+zT+zhNri23iz4h2strpZxJaaU4KSXY6hpe6R/7PVvYdfsy2ihtraK1toIoLeFBHFFEgVEUDAVQOAB6UAVvC2g6N4W0G20Pw/p8On6dartihiHHuSerMepJ5Nae7PWot2Kz/EOvaJ4d0t9V8QarZ6XZR/emuZQi/QZ5J9hk0DNQ4PSs/XtW0zQdMl1TWtRtNOsYhl7i5lEaD2yep9utfM3xU/a0tbcy2Hw60oXbjK/2nqClY/qkPU/ViPpXz95vxM+MniU7hq/ifUAf+2NuD+UcS/lQI+kviT+1j4b07zbLwPpr61dDK/bLsNDbKfVV++//AI6K+dde8RfFf40a39g8/VdectuXT7KPbbQj1KLhFH+03517N8Ov2WtPtGjv/iBqn22YYb+zNPcrEPaSbq30QD/eNfQ2gaZpegaUmk6Dptpplgg4gtYhGv1OOWPucmiwz5q+Gf7LFwTHe/EPWBEvBOm6a4Z/o8xGB9EB+tfQmjaP4F+HXh+aTTbHSfDemwr/AKRdMQhYeskrHcx9iT7CvNPi5+0X4S8HGbTNA8rxJraZVlik/wBFgb/bkH3yP7qfiRXyH8SviD4q+IGpC98S6rJchCfJtk+SCAeiIOB9eSe5NMD6M+LH7VNjYtLp3w6slv5hlTql7GRCvvHEcFvq2B/smvl7xh4t8ReL9WbVPEmsXep3R6NM+Qg9FUcKPYACsSkNIQpYnrTaKKAEzRRRQAUlFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFKKSloAUUoNNpRyaAJUr9MfAp2+CNAGeRpNp/6ISvzNXv9K/SXwPKf+EL0DJ5/sq0/9EJTQ0dQsnPWpkfI61lrIR3qeOWmM0VbAqaOQfWs5ZPepUlUHmgD4g/a2in1H9o/V7KztZbi5njso4ookLPIxtowFAHJJr2/9nX9nW18Mm28UeO7eC81oYktdObDw2R6hn7PIPT7q+55HqmneDvDlr8QtT8d/YhNrt+kUQuJQD9mjSJY9sQ/h3bclupzjpXWeeqRs7uqoilnZjgKB1JJ6D3pWEX/ADNxyTknuaq6vqmnaNps2qavqFtYWMAzJcXEojjX6k9/brXgfxb/AGm/C/hvztM8HLF4j1ZcqZwxFnC3+8OZCPRcD/ar5Q8YeMPHnxJ8QQtrGoX2s3csm21soUJRCf4Yol4H4DPqTQB9LfFf9rTT7BpdO+Hmnfb5hlf7UvoysK+8cXDP9WwPY1833l948+Lfi1BJNq3ibWJT8kaguIl9lHyxp+Qr1r4Yfs0ahdtFqHxIun0q34YaVaMGunHpI/KxfT5m9hX0t4Y0TQPC+krpPhjR7TSbEdY4F+aQ/wB53PzO3uxNFgPCPhp+y9Z2vk6j8Q9T+1S8N/ZOny4QH0lm7+4T/vqvofRrPT9D0mLSdF0610zT4h8ltaxBEHucdT7nJpfMJIAGST0HevEPjV+0Lo3hBrjQ/C/kaxry5R5c7ra0b3I/1jj+6OB3PagD1D4h/EHwt4C0j+0fE2oiAOD5FvGN89wR2RO/1OAO5r5A+Mfx78T+O1m0zT2fQ9AbK/ZIJP3s6/8ATaQct/ujC/XrXmHirX9W8T6zNrGuahPqF9McvNM2T7ADooHYDAFZe3j2pXAaODxWhomjanrmoR6fpNlPeXUn3Y4lycep9B7nivQPhX8H9Z8VGLUdW8zStHb5ldk/fTj/AGFPQf7R49Aa+ofBXgrRfDtgLDRNOjs4SP3j/ellPq7nlj+g7AUWCx4x8NvgFbQPHfeMZRey8H7BA5ES+zuMFvouB7muP+N/wd1DwWra7oyS33hyR8FyMyWTHoknqvYP0PQ4PX7Q0zR1VR8ua34dNgkt5Lee3imglQxyxSIGSRTwVYHgg+hp2A/LVlYdRikIr6T/AGk/2erzw2tz4u8D2slzoIzJeWK5aSw9WXu0X6r3yOa+b5EI60hEeKSnEUlADaKWkoAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigApaSloAWgUgpaAHrnB+lfot4NmYeD9Cz/0CrT/0QlfnQua/Qbwrc58KaGB/0DLX/wBEJTQ0dTHOxPWrCTEY5rDS4Ixz1qdLkletUM3Yp+OTU6yjIrk9W13TtE06bU9Xv4LGyhGZJ5n2qvt7n0A5PavnP4tftF6nqSTaT4CWXTbQ5VtSlGLmUf8ATNekQ9+W/wB2k2I+g/ij8XPB/wAPLZ01O8+2attzFplqwaY+hc9I19259Aa+Qviv8ZPG3xCeS2vb0adoxbK6ZaMViI7eYesh+vHoBXF+FPDfijxr4i/szQ7C71XUZ2LyMDnAPWSRzwo9WY19V/CH4DeHfBzQ6r4na38R62mGWIrmytm9lP8ArWHqw2+inrS1YHiXwm+BvizxuItUvs6BoDHIvrmM75x/0xj4L/7xwvv2r6u+HPgnwr8PbQw+F9O8u6dds2o3BEl3N65f+Af7KgD610l1dSTv5krl2Ixk9h6ewqo7kZIyaaQF4zZPXPvmob7UbbTrCe/v7mK1s7dDJNPK4VI1Hck9KwPE/ibR/DGiT6zrt6lpZQj5nPLO3ZEXqzHsB/LJr48+M3xa1j4hXv2c77HQYXzbWCv1PaSUj7z/AKDoPUjdgO4+OP7Ql34iW48O+CpJtP0c5Se+GUuLsdCF7xxn0+8e+OlfPz7d3yimvjPyipbQxmdBOzJEWG9lXJC55IGRk47ZqRFrRdI1LWdSh07SrSW7u5jhIoxk/U+gHcngV9JfCn4Mafowiv8AxEkWpaoCGWLGbeA+wP329zx6DvXV/CLwr4VsfDVteeEnS7tbtQXvjzJMw6q5/hIP8HGP1PqulaXgDK5p2GitpGk5CkjmunsNNUdVwas2FkEx8ta8MQAHHNMZBb2yp2/SriR8cCnomBUoTHagBse5encY6dq+VP2l/wBnASi68ZfDuxIYZlv9GhXr3MluP1Mf/fPpX1iOlOVypyOMd6Qj8kZUKsVKkEHBBHIqPBr7p/aY/Z6tvGn2nxX4Jt4rTxHgyXVkuEi1D1Zeyy/o3fB5r4i1OyuNPvJrO8glt7mBzHLDKhV42BwVYHkEHtSEUTSU4ikNADaKWigBKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigBRS0lLQAoPBAr7y8IzhPCeibuv9m2v/olK+DeccV9w+F7hYvCOkS3EqxRx6Xbs7uwVVUQrkkngCmho6YXIOTXD/En4s6D4Jje1cjUdXIyljC+NnoZW/gHt94+nevM/ij8buJtH8FS46pLqhHPuIQen++efQd68P06y1bW9bjstPtbrUtRvJcJHGpkllc9fcnuTTbC5sfEXxx4j8a6mL3XL5pEQnyLWP5YIB6Iv9Tknua9A+C3wQ1rxnFBrXiB5dD8Ov8ySsn+kXY/6Yoe3+23Hpu6V6r8F/gNpXhyODXPHENvqutjDw6fw9raHsX7SuPT7g/2q9mndpJC7sWJ7n+VJICn4a0TQvCuhronhjS4dNsBguE5knYfxyueXb68DsBVtiRyKjL7e+aieWqGOeYjvWN4x8V6N4R8Pz63rlz5NrFwqrzJM/aNB3Y/kByeBTfFGu6X4d0G61zWbkW9jarl26sxPRFHdieAP6A18UfFPx5q3j3xE2oXzGGziJWys1bKQJ/Vjxlu59gAE2IsfFr4gav8AEHXjf37mCziJFnYo2Y7dP/ZmPdu/sMCuKzRmk61Ihc0tNoFAHc/CL4ka58PNdFzYf6Vp0zD7bp8jYjnUdx/dcdmH45GRX3r8MfFPh3xv4bh1zw7dieFsLNE+BLbSY5SRex9+hHIzX5qIcHiur+GnxB8R/D3xJHrfh662PgJcW8nMNzHnlHXuPQ9QeQRRcD9MYkAPGKsoM81wvwW+JPh74n+HP7T0h/IvYABf6fI2ZbZj3/2kPZx16HB4rvgAtUMkQcU/IqIH0p1AxScUZzSdKaWA70AODc14x+0f8DtI+Jlo+saSsGneLIk+S4I2x3oA4jm9+wfqOhyOnsLt6VCzkGgR+WfiPQtV8O6vdaPrdhPYahaOY57eZcMh/qPQjgjpWSRzX6M/Hf4U+H/ilooS8K2Gu2yFbHU1XJX0jlA+/H+q9R3B+B/HXhDXfBXiG40HxDYvaXsBzjqkqHo6N0ZD2I/nUiOdNIacRzSUAIaSlpKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiilFAAKWkFLQA5Wx0rtvHPxF1vxTpVjoqt9h0q0t4ofs0b/AOuZEC75D/F0yB0H15riB616t8Dvg9qnxCnGpXrS6X4bhk2y3m357hh1jhB6n1b7q98nggHNfC74deJ/iDrv9naFbBYIsNd302VgtUPd29T2UZJ7Cvs34X/D7w78OdKa10WI3OoTJtvNUnQCaf1Vf+ecf+yOvcmt7w5pGleGtCg0LQdPi0/TYPuQx8lm7u7dXc92P6DirjbjVJDsDMTULk5IqQ8DrVeR8UxjZDgEg1Svbu3trWa6u547e3hQySyyHCxooyST6AVNI3HWvmv9qf4gme4bwLpE5EUJDapIh/1knVYfovBb/awP4aGxHBfG74k3XjrX/Ltmki0KyYiyhPG89DK4/vH9Bx6586ajJxzSGoEFFFJQAtFJRQAvNOU802lzQB0Pgrxdrvg3xBba94dv5LK/tz8rryHXujr0ZT0INffXwB+MmifFXSDGBHp3iG2j3XmnFuo7yRZ5ZPbqvfsT+cqmtTw7rep6Bq9rq+jX01jf2kgkguIW2ujD0P8AToaAP1Y4FLnjmvE/2cvjxpnxMt49D1nyNP8AFcSfNEDtjvgBy8Xo3cp+IyOntTfKOeaoYM2KiZs0Me9RsaBgxx3qvNJ6U6RjVWQmmAyR89a474r+B/DnxG8Nf2Nr8RSWIE2N/EoM1o57r/eQ90PB9jg11NxJgYrPnkz9KAPz2+KHgHXvh/4jk0bXIFwQXtbuLJhuo8/fQ/zB5B4NciwxX6J+OvDWheMPD02heIrT7TZyfNG68S28mOJI27MPyI4ORXxL8XPhvrXw91kW18BdabOSbHUIlxHOo7H+647qenbIwalqxJwhopTjtSUgEooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigApaSlFACilCk9qEAPcCvov8AZ8+CX2kW3i3xxZ/6GcS2OlyrgzjqJJh2TuF6t1PHUAzP2f8A4HS+Jo7fxT4vilttBJD21pkpLf8Av6pF/tdW6L6j6vgjt7e2itrW3htreBBHDDCgRI1HRVUcAChpCxzjsAABgADoAOwHpTlJJqkhiFicUMcClYgLUEkhJpjGysagk5GTTpDxVaV8cUAMc4PB/KvBPjj8FzqEt14o8GwE3TFpr3TR/wAtSeWkh/2upKd/4fSveGIzk1FJIccZB9qLCPz5lUrIUKkMDggjBBph4r6q+NXwntPFiy63oEcNp4gALSpwsd79eyyf7XQ9/Wvly+s7uyvZrO9t5be5gcpLFKpVkYdQQehqGrCK9FKaSgAooooAKUUlFADqUGm0uaALVheT2N1Fd2c8lvcwuJIpYnKujA5DAjkEetfav7NP7QsHi9bfwp44uorbxDgR2l85CR3/AKK3ZZf0btg8H4gBp6sQQQxBByCD0oA/WCR8cdMVC78V8r/s1/tDtcG18HfEG9AfiKw1iZsZ7COcn8hJ+DetfUMvy5z1qhhI9VJ5D60+WQAVSmkJzzTGRTuelULiQqPepZ5eaz55GJPpQBHNKxFYfifStL1/RbnRtbs0vNPuRiSJuMEdGU9VcdmHT6ZFac7kHGaoXEmcigD4++MXwvv/AAFf/aIXe/0K4fFre7eVPXy5QPuuPybqO4HnRr7x1G3tb+yuLHULaK6s7hNk8Ewyki+hH6gjkHkYr5c+M/wum8GzNq2kebeeH5nwrnmS0Y9I5Pb0fofY8VLRJ5hSUp5pKQBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFKCM80lLmgD3/8AZ6+HHh5Vt/F/i/UdKZuJLDTZruPj0llBb8kP1Pofo7/hJdDLkya7pZJ6k3sf/wAVX55UpII6CmmO5+hv/CR+H1669pP/AIHRf/FVOviLw+VyNe0j/wADov8A4qvzqH0pcj0FFwufog/iPQCcf27pOf8Ar+i/+KqN9f0Lr/buk4/6/ov/AIqvzz49BRkeg/KnzBc/QV/EGhk/Lrmlf+BsX/xVQSa9ovOdZ0v/AMDYv/iq+AePSj8BRzBc+95Nc0Y8rrGmf+BsX/xVV31zSeh1fTf/AAMj/wDiq+D+KUEegpcwXPuz+2NJIydW07/wLj/+Krgvi54V8J+NrBpxq2lWWuQpi3vRcx4kA6Ry4PzL6N1X3HFfKG72H5U00XEWtWsbnTdSnsLxUWeFtrhHDrn2YEgj3FVaKKQBRRRQAUUUUAFLSUUAKKWm0ooAeHIHFfQ/7Ov7QFz4f+zeE/G9zJcaKMR2l++Xksh2V+7RfqvbI4HzrSg0AfqLCftdtHdWp+0W8qh45YvnR1IyCCOCD6ioZ4ZwD/o8v/fBr8zINU1KCMRQ6hdxxqMBUnYAfgDTjrGqnrql8f8At4f/ABp3Hc/SKa3u2PFtOR/1zNUrm2u1H/Hpcf8Aftq/OtdZ1UDjU74f9vD/AONI2s6ux51S+/8AAh/8afMFz9BJrW9JJ+yXOP8Ark1UJ7a87Wlx/wB+m/wr4KGs6uBgapfD/t4f/Gm/2vqv/QTvT/28N/jRzBc+65Le7YkC1n/79NVG8s2lilt7qxaeGVDHLDLCWSRT1Vh3Br4jGsaspyuqXw+lw/8AjStrOrN11S+z/wBfD/40cwXPSvjN8J7rw482u+HrO5k0MndLEylnsiexJ5aP0bt0PqfJjxxVx9W1V0Mcmp3rowwVadiCD2xmqZOTmpEJRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAtHekooAXNFJRQAuaKSigBaSiigAooooAKKKKACiiigAooooAKKKKACiiigApc0lFAC0UlFAC5opKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiilxQAlFLikoAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACilxRigBKKKKACiiigAooooAKKWgigBKKKKACiiigAooooAKKKKACilxS4oAbRS4oxQAlFLikoAKKKKACiiigAooooAKKKKACiiigAoopcUAJRS4oxQAlFLSUAFFFFACgV6d8IPgp4q+J2j32qaBd6VDDZXAt5BdzsjFiu7gBTxivMh1r7N/YFGzwB4kO7/mKxj/yCKAPmb4t/DXxD8M9atNK8QS2Ms13b/aIzaSl12bivJKjnKmuKIxX0v+35KD478NYHP9ksCf8Ats9fNgRmoAYATWr4U8Paz4o1uHRdA0251G/nOEhgTJ9yewA7k4Ar1H4JfAHxX49kg1LUVfQvDrkN9smj/eTr/wBMUP3v944X69K+zPCvhb4ffCXwlO+nxWWi6fCgN5qF1IPMlPrJIeWPoo49BQB8mp+yV8TSiM174cjLKCUN45Kn0OEI/KvP/iz8LdS+G8sVprmv6Bc6jJg/YrG4eWaNf7zgoAg+pyewr2X43/tS3t6J9E+G6SWNqcpJq8yYnkH/AEyU/wCrH+0fm9AtfL11c3F1cyXN1PLPPKxeSSRyzOx6kk8k0AREUYpKWgB0aFjXuvhz9lz4h6/4f07WrG90BbfULaO5hEt04YI6hhkBDg4NeFLu7HFfp78GWMfwq8H9/wDiTWf/AKKWgD8zdd0y50bW77SLvYbixuZLeUocqWRipwfTIqlXT/FOXf8AEvxRxjOsXX/o5q5kqaAExWp4Y0W61/xBp+iWTRLdahcx20JkbC73YKMnsMmsztXX/BVS/wAXvCAzx/bVp/6NWgD0PxR+zF8QfDnhrUtf1G80A2mnWz3MwiunZyqjJ2jYMn8a8OdMd6/Tn43hT8HPGat0Gi3X/os1+YrnPQ8UANooooAKcqk9BSCtPwxo+qeIdfsdD0a1a5v76ZYYIx/ExP6AdSewBoA6/wCD3wg8X/FGa/Hh5LSG3sAvn3F5IUj3N0QEAktgE4x0H0ru/EP7KnxJ0nQrzVBPol79kgaZre2uHaWQKMkICgBOAeM819ifCrwdpPw2+Htn4etZYljtYzNfXbYUTSkZklY9hxx6Ko9Kg+FXxL8N/Eex1C98Pzv/AMS+8e3kjkwHKgny5cf3XAyPoR2p2GfmMwANNNe+ftifDBPBPjX/AISLR7XZoGuO0ihB8ttc9ZIvYH7y+xI/hrwU/SkIbRRRQAUoBPQUlSI+2gD3fw9+yv8AETWNCsNYgvvD6QX1tHcxB7twwR1DLkBODg1yXxb+CHjn4bafBqetW1rdabK2xruxkMkcL9lfIBXPY4wemc198fCuRpfht4VUdTo9mB/35SptF1nwx488O3qWsltqunM8tjf20qA7XUlXikQ9Dx+IwRTsM/LUjnFJivoL9pb4BT+BZJ/E3hKKe98MO26aLl5dPJ7MerR+jduh7E/P2c9BSECgHqcV638L/gD4z+IfhSPxJod3o0VnJNJCoup3V9yEA8BDxz615KuM/N0r74/YoZf+FDWIX/oI3f8A6EtCA+Lvih4F1j4eeLZvDOuS2kt7DFHKzWzl0IddwwSAentXK17n+20p/wCF+agSf+XC0/8ARQrw00AFOUA8Zporpfhdolt4k+I3h3QbwkW9/qUEE2DjKM4DD8s0Adb8M/gN8RvHunpquk6ZDaaXJ/q7y/m8mOX3QYLOPcDHvXZv+yV8RweNT8Nn/t5l/wDjdfZvibWdK8I+EL/W7mLydM0izaUxQKMiNBhUQdPRR+FfM93+2LEsp8jwA5TPG/VRnHviKnYZx0f7JHxFK5bVPDYP/X1J/wDG6im/ZL+I6njU/Df/AIFS/wDxuu0H7ZEYUbvh62f+wt/9qqKT9sTf934ffnq3/wBqo0Ece37JvxECZ/tTw2T/ANfMv/xuvP8A4t/CXXvhpbWMmv6lo8st8zCGC0nd5Nq9XIKjC5IGfU/Wvbl/a/GPm8A/+VX/AO1V88/FbxxqnxA8a3niTU8RmY7Le3Vsrbwj7sYPfHUnuST3paAcnRSnmigB0UbSSLGuMsQBn3r3qf8AZT+IsFlLdSah4dKxxGVgLqTOAuT/AMs+teE2YP2uHH/PRf51+peoMraHdqf+fOTP/fs0WA/LCRQOlMp7rgnmmUAFFFFABS0lKKALuh6bcavrVjpNqUWe9uI7eMucKGdgoyfTJr3dv2TPiMq86l4bz/19Sf8AxuvIPheXPxH8M4x/yF7X/wBHLX6TeKNUbR/D2q6x5X2g2FnPdeVu2+Z5aM+3ODjOMZxTSuB8cH9k74h7M/2p4bz/ANfUv/xuox+yj8Q++qeGx/28y/8AxuuyH7YKlf8AkQBn/sLf/aqgl/a8k6p4ATHvqp/+NUaDOQl/ZU+IaH/kKeHCPa5l/wDjdRv+y54+UYGpeHmJ9LiX/wCN11p/a6dhz4BQf9xU/wDxqsDx1+05qniDwxe6RpHh1dFubpPKN4L4ytGh+9tGxcMRxnPGfWjQR4Z4o0Z9B1690eS+s72SzlMUk1pIXiZh12sQM4ORnHasulbIOM5pKQDhX2F+wfI0fgTxECeP7Vj/APRQr49HWvrv9htwvgTxDk/8xSP/ANFCmtwR2/x4+C8fxU1vTNU/4SMaSbG0NuUNn52/Llt2d6464xWf8LP2cvCPhHURqmuXX/CTX0b7rdZ7cR28WOh8vLb2/wB449u9c9+1D8V/F/gPxHo9j4Zvba3gurJpphLapKS4kZc5YccAVzHwv/ahvor0WPxAt0ntpG+XULOEI8Ps8Y4ZfdcEehoGe3/Gr42eHvhlAlrc28+pa1PFvtrKPKIF6BnkIwq8dBk+w618V/FL4k+K/iJqv23xBqTPAjE29lDlbe3H+ynr/tHJPrX3Rq+meDPiX4TjW+hsNe0e4BME8bbth9Ucco4/A9iO1fLPxj/Z21zwnHPrHhV5de0Zcs0QX/S7Zf8AaUffUf3l/EChgzwlmJ6000rE8jGKQ0hBQKSloAegB5Nfpp8IrlV+F3hLA+7o1n/6KWvzJG4nAr9JvhQyx/DTwpGzcf2RaZ/79LTQzzDxJ+yr4Y1zxDqOtTeLtXhkv7qW5eNLWMqhdyxAOeQM1SX9kPwrtx/wmmtZ/wCvSL/GvOvGv7SfxK0rxfrOlWM+kfZrO/ngi3WCltiSMoyc8nAFZMf7UHxUU5Nxo346ev8AjRoB6yv7IPhQN83jTWse1pF/jWx4U/Zd8MeHPE+l69beLdYnl067iukie2iCuUYMASDkA4rxGT9qL4pMOJ9EX6acv+NbPw6/aQ+JOs+O9B0bUZ9JazvtRgt59lgqtsdwpwc8HB60aCPqb42zbvg94xBPXRrr/wBFmvzQZcDiv0h+MciyfCXxcueujXX/AKLNfm62V4oYDTQKOtA4OKQCjrX2L+xR8Mm0jSj8RdZgAvb+NotKjccxQHhpfq/Qf7IP96vAvgB8OZPiL44hsplZdHssXGpyg4xGDxGD/ec8D0GT2r7b+IXjDTPh34Cu9duI41trGJYrS1T5RJJjEUSjsOPwUE9qaGeT/tp/FU6Tow+Hmi3JW+1GMPqkiNzDbnpF7F+p/wBn/er54+A3xCufht8QLXXFaSTTpf8AR9St1P8ArYCeSB/eU/MPcY7muN8Ta9qPiPX77XNXnNxfX0zTTSHuxPQegHAA7ACs3ce1IR+nPjnQfD/xI+H1zo1zNHcabqlustrdx4bYxG6KZPcHB9xkd6/N7xr4e1Xwr4p1Dw7rMPlXtjMYpAPusOzKe6sMEH0Ir6X/AGKfiS8lvJ8OtYuTvjDT6Qzt1XkyQj6cuB/ve1dF+2H8OU8SeGR400i2B1fSIiLtUHNxajkn3aPk/wC6W9BTGfFpFJSk5NFIQDrT41DdaYKXDHpQB+oHwvlWH4f+FQvIXSbL/wBEpXwVpXxF8S/D34wa5rOgXOFbVLhbq0kJMN1H5zHa4/kRyD0r7j+GEuzwH4WVz00uz/8ARSV+eHxAZB451/b/ANBO5/8ARrU2B+hvwp+Ivhn4meFzqOlOnmBPLv8ATpyGktyRgq4/iQ84bGCPfIr5x/aV/Z7Gkrc+Lvh9aNJp/Mt7pUYy1t3Lxd2j9V6r2yOnz74J8Wa/4O8R2+veHr57S9gOOOVkU9UdejKe4P8AOvvD4JfFfRfiTonnWzLZa1bIDe6ezfMn/TRD/FGT36joexJuM/PRVLmvvL9i/wDc/Amy55Oo3X/oS1wf7SHwIi1I3Pi7wFZpHfnMl9pcS4Wc9TJCB0fuU6HqOeD1/wCx28sfwTtI5Aysuo3QKkYIO5cihAeCftqzGT486h/142g/8hCvE8V7R+2Oit8c9Qb/AKcrT/0UteL9DSEKK7z9n1k/4XZ4ODf9BeD/ANCrg93tXcfANWPxp8IEf9BaD/0IUAfcv7RE3/Fi/GIHfTG/9CWvzmZiTkjFfoZ+0BNj4H+LwT10xh/48tfnizhj0psZ6B8D/hnL8U/FF1oVvrEWlG2s2ujLJAZQ2HVduAR/ezn2r2RP2P71M5+IFl/4LH/+OV4X8KviLrnw112fWfD8FjLcz2xtnW7jZ02FlY4CsvOVHevSW/aq+Jchz9g8NqPazk/+OUtBHTyfshXmcj4gWh+mmP8A/HK4T41/AmX4ZeFLbXZvE8Oqie9W08lLMxFco7bsljn7mMY716r8APjr4t8d/EFfD2uWukR2hs5pt1rbuj7kAI5LkY/Crn7bZaX4V6b6DWo+v/XGanZWA+N3+9SYpXGDikBxSAs6eQt5Dn/nov8AOv0+1aTdo14FPW0k/wDQDX5gWKl72DH/AD0X+Yr9MtUl8nSLzJzi1k/9ANNAfmNg96Q0523ngUhUjqKQDaKWigBKUUlLQB0nwvUv8SPDIzgf2va/+jVr9HvEtquq+H9V0jzhCb6zntfMK7tnmIybsZGcZzjNfnB8NA//AAsXw1t/6C1r/wCjVr9CvGWpz6T4V1rVLbZ9os7C4uIt4yu9I2ZcjuMgU0M+d/8AhkgYz/wn6D6aUf8A47Sp+ydF0fx8Pw0r/wC21wrftO/E4/8AQDH0sB/8VTD+0p8S2536L/4A/wD2VGgjuZ/2UYIx8vj3d/3Cv/tteU/Gv4Z6V8OJbOxj8WDV9UuAZHtVs/K8mLs7He3JPQY6An0ztv8AtKfEgjBOiH/tw/8Asq8r8Ta3qPiHXLzW9VuWuL68kMkrn1PYDsAMADsAKNAMw0lFFIBynmvq79islPBGvEMP+Qmn/ooV8oV0Hhbxt4s8L20tt4e1+/0yCZ/MkS3k2hmxjJ98ULQD2L9td93i7w6Sv/MNf/0a1fP/AADmtjxT4r8QeKLiG48Qatd6nNAhjie4fcUUnJA9s81i9aAOt+HfxE8UeAtT+2eHtQaKNyDPayfNBOPR06fiMEdjX1z8Ivjd4b8eiKxlddI108Gymk+WU/8ATJ/4v904b69a+GadG5Rgy5DA5BBwQaaYH278Xfgd4X8crNqFiseh682SbmFP3U7f9NUHU/7S4Prur5H+IHgLxN4F1Q2HiLT2g3Z8m4Q74Jx6o44P06juBWjF8XvidFCkMfjjWxGihVBuScADA5PNUte+I/jrXtMk0zWfFOpahZS43wTybkJHQ4Pf3odgOU4zzQTRRSAUFj0Ffol8LHZfh34WV2x/xKrTv/0yWvztViprsrP4q/ESzsbeytPGOrwW9tGscMSzkKiKMKo9gBTTsBn/ABJCJ8QvEmDk/wBq3P8A6NaucJzUt7c3F5eTXl3K81xPI0ksjnLOzHJJ9yTUNIBQcV1/wgVD8UfCpI/5i9r/AOjVrkKsade3enX9vf2NxJb3VvIssMsZwyOpyGB9QaAP0J+L8+PhZ4sAb/mEXP8A6LNfnezbjXYan8UviHqen3FhfeL9WuLW5jaKeKSbKyIwwQfY1xtNu4DuR0qawtLrUL2CysoJJ7m4kWKKJBlndjgAD1JNQZq9oOsanoWqwarpF5LZXtu26GeI4eM4xkHscE0gPvP4J+BLb4d+CbfRlMb6jORNqMyn78xH3Qf7qj5R+J718yftQfEs+NfFv9k6Zcb9B0h2jgKn5bibo8vuP4V9hnvXHXnxX+I93ay20/jXWpIZo2jkRrg4ZSMEfka4r8abYCsQaQYFJRSAu6Rql9pGqWup6bcPbXlpKs0EqHDI6nINfoJ8J/HFn4/8B2evxCJZZFMN9b9RFOB86Y9DnI9mFfneDg10PhXxt4q8Kx3EfhzXr/SluSpmW3lKiQrnBI9smmmB237SXw6j8B+M2uNNhI0LVC01mQOIW/jhP+6SCPVSPQ15R3ro/Evjzxj4lsBYa/4j1DUrVZBKIriTcocAgMPfBP51zlIA6U5X29qZSjGaAP0d+HExk8E+GRnH/Essx/5CSvz+8eR7fG2vHOf+Jlcf+jWrbsvi18SLKzgtLTxnrEEFvGscMaT4CKoAUD2AArjbu5uLu6lurmVpZpnaSR2OSzE5JPuSabdwIw2K0fDuuav4f1q21jRb6ayv7Zt0U0RwR6g+oPQg8EVmUoOKQH3X8CPi9p/xD00Wd8YbHxJbpm4tQcLOo6yRZ6j1XqvuOa9KtktbVZFtYIIBLK00gjQKHkb7zHHUnHJ71+aem6hfaZqEGoafdzWl3buJIZonKujDoQR0rsD8X/ib1/4TfWf+/wDTTHc6X9r12b436gc/8udr/wCiVryEnNafiTX9Y8R6o+qa5qE+oXzqqPPM2WIUYAz7CsukIUVueA9fbwz400bX1QuNPvYrhlHVlVgSB9RkVh0CgD9JYp9B8aeE2aOSDVND1W3KHDfLJGw5U45BHccEEeorzb/hmz4VHJ+za0MngDUeB+aV8g+F/GXinwuXPh3X9S0sOcuttcMisfUr0P5Vv/8AC5fimRj/AITnWf8Av/8A/Wp3GfTg/Zt+Fe7mDWyP+wiP/iKdJ+zl8KRwttrmf+wn/wDYV8wr8YvieB/yPGtZ/wCu/wD9amH4wfE4tlvHGsn/ALb0XQH1/wDD74S+BvAusSaxoFpefbnhaESXN0ZdiHG7aMAZOOvNeW/tr+J7A6FpHhKGdJL83f26dFbmFFRlXcOxYuSB6L7ivEbj4vfEyaFoW8ca3sYYOLkg/mOa4q6uJ7q5kubqeSeeRi0kkjlmYnqSTyTRcCM5J5oIpKKQixp7lL2A/wDTRf51+llwyXcEkMn3JUKNg84Iwa/MxSVYMpwQcg13SfGD4nIcr431of8AbemnYD6Z/wCGbfhepBMetn/uID/4inN+zn8LSuPJ1zP/AGER/wDEV8zP8Yvig/3vHGtH/tvSJ8YPiavTxvrP/f7/AOtRdDPpFv2cfhkCfk1vH/X+P/iK5z4lfCD4R+CvB97r96utkQrtgi/tBczTH7iD5O55PoATXh7/ABf+JrHnxvrP/f8ArG8U+NPFPiiCCDxDr19qcVuxaJLiTcEJ4JA9eKLoRgsVJ4GKbSUtIDofhtvHxC8OFT/zFbb/ANGrX6FaraW+qabe6Zebjb3kElvNsbDbHUq2D2OCa/NmxurixvYLy0meG4gkWSKRDhkZTkEe4IruP+Fx/E7GD431r/v/AP8A1qadhn0x/wAM3/CvGPL138NRX/43TG/Zy+F4HCa9/wCDFf8A43XzM3xf+Jp/5nfWf+/9H/C3/ib38baz/wB/6LoD6Rl/Zy+GRPy/24Prfqf/AGnVaX9nb4bRKXZ9aVVBJZr9QAB1JOzpXzwPi/8AEwf8ztrP/f8A/wDrVU1P4n/EHUrGexvvF+rT21xGY5o2nOHU8EH2NF0Bn+Px4aj8U3sHhIXTaRC/lwSXEgd5ccF8gDAJ6DHTFc/RRSEFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQB//2Q==';
const others = new Map(), seats = [], keys = {}, me = { x: 0, z: 15.8 };
const H = .5, floor = z => H * [1, 2, 3].reduce((n, r) => n + Math.max(0, Math.min(1, (z - 2.6 * r + .65) / .7)), 0);
let gl, U, on = false, seat = null, myN = 0, yaw = 0, pitch = 0, eye = 3.5, dim = 1, light = 0, lastKey = '', last = 0, sent = '', sentAt = 0;
let move = { x: 0, y: 0 }, scale = Math.min(devicePixelRatio, 1.6), slow = 0, VP, V, P;

// ---------- hình khối ----------
let buf = [];
const vert = (p, n, c, e, u = 0, v = 0) => buf.push(...p, ...n, ...(c.length ? c : [c, c, c]), e, u, v);
const quad = (a, b, c, d, n, col, e = 0) => [[a, 0, 1], [b, 1, 1], [c, 1, 0], [a, 0, 1], [c, 1, 0], [d, 0, 0]].forEach(([p, u, v]) => vert(p, n, col, e, u, v));
function box(w, h, d, c, x, y, z, e = 0) {
  const a = x - w / 2, A = x + w / 2, b = y - h / 2, B = y + h / 2, f = z - d / 2, F = z + d / 2;
  quad([a,b,F],[A,b,F],[A,B,F],[a,B,F],[0,0,1],c,e); quad([A,b,f],[a,b,f],[a,B,f],[A,B,f],[0,0,-1],c,e);
  quad([a,b,f],[a,b,F],[a,B,F],[a,B,f],[-1,0,0],c,e); quad([A,b,F],[A,b,f],[A,B,f],[A,B,F],[1,0,0],c,e);
  quad([a,B,F],[A,B,F],[A,B,f],[a,B,f],[0,1,0],c,e); quad([a,b,f],[A,b,f],[A,b,F],[a,b,F],[0,-1,0],c,e);
}
// Ống: axis 0 nằm ngang (tay vịn, gối đầu), 1 đứng (rèm, cột)
function tube(x, y, z, r, len, axis, c, seg = 10) {
  for (let i = 0; i < seg; i++) {
    const pt = (k, s) => { const t = k / seg * Math.PI * 2, u = Math.cos(t) * r, w = Math.sin(t) * r; return axis ? [x + u, y + s * len / 2, z + w] : [x + s * len / 2, y + u, z + w]; };
    const t = (i + .5) / seg * Math.PI * 2, n = axis ? [Math.cos(t), 0, Math.sin(t)] : [0, Math.cos(t), Math.sin(t)];
    quad(pt(i, -1), pt(i + 1, -1), pt(i + 1, 1), pt(i, 1), n, c);
  }
}
// Bảng màu: đỏ nhung, gỗ tối, vàng đồng, ánh đèn ấm; chữ và điểm nhấn trắng
const RED = [.56, .04, .09], RED2 = [.7, .08, .13], DEEP = [.34, .02, .06], GOLD = [.78, .6, .3], WARM = [1, .76, .45], WOOD = [.16, .09, .08], WALL = [.085, .07, .09], CARPET = [.13, .045, .065];
function room() {
  buf = [];
  box(22, .2, 10, .05, 0, -.1, -5.3);
  box(22, 14, .2, .025, 0, 7, -10.2); for (const s of [-1, 1]) box(9.5, 14, .2, .07, s * 6.25, 7, 11.2);
  box(3, 9.9, .2, .07, 0, 9.05, 11.2); box(3, 1.5, .2, .07, 0, .75, 11.2);
  box(22, .2, 1.2, CARPET, 0, 1.4, 10.65);
  box(3.2, .2, 6, CARPET, 0, 1.4, 14.2); box(3.2, .2, 6, WOOD, 0, 4.2, 14.2); box(3.2, 3, .2, WALL, 0, 2.8, 17.2);
  for (const s of [-1, 1]) {
    box(.2, 3, 6, WALL, s * 1.6, 2.8, 14.2); box(.08, 2.6, .12, GOLD, s * 1.45, 2.8, 11.1, 1);
    for (const z of [12.5, 14.5, 16.5]) box(.05, .3, .2, WARM, s * 1.48, 3.1, z, 1);
  } box(22, .2, 22, .02, 0, 13.7, .5);
  for (const s of [-1, 1]) {
    box(.2, 14, 22, WALL, s * 11.1, 7, .5);
    // Viền màn hình, rèm trắng xám, cột và đèn tường
    box(.1, 10.4, .1, .9, s * 9.1, 6.4, -9.95, 1);
    for (let i = 0; i < 7; i++) tube(s * (9.5 + i * .25), 6.2, -9.7, .2, 12.4, 1, i % 2 ? RED : DEEP);
    for (let z = -6; z <= 9; z += 5) {
      tube(s * 10.95, 6.5, z, .28, 13, 1, WOOD, 12);
      for (const y of [.15, 12.9]) box(.7, .3, .8, GOLD, s * 10.8, y, z);
      box(.2, .7, .3, WARM, s * 10.62, 5.4, z, 1); box(.3, .08, .4, GOLD, s * 10.62, 4.95, z);
    }
    for (let z = -3.5; z <= 7; z += 5) {
      box(.06, 4.2, 2.9, GOLD, s * 10.98, 6, z); box(.08, 4, 2.7, .02, s * 10.96, 6, z);
    }
    box(.05, .12, 21, GOLD, s * 10.98, 10.6, .5, 1); box(.08, 1.2, 21, WOOD, s * 10.95, 1, .5);
    for (let z = -8; z < 10; z += .8) box(.12, .06, .25, WARM, s * 9.3, floor(z) + .05, z, 1);
    box(.05, .04, 19, WARM, s * 6.5, 13.58, 0, 1);
  }
  box(18.4, .1, .1, .9, 0, 11.55, -9.95, 1); box(18.4, .1, .1, .9, 0, 1.25, -9.95, 1);
  box(20, .5, .7, WOOD, 0, .25, -9.5); box(20, .04, .05, WARM, 0, .52, -9.15, 1);
  for (let i = 0; i < 260; i++) box(.05, .02, .05, .5 + (i % 5) / 10, (i * 7.31 % 21) - 10.5, 13.55, (i * 3.77 % 21) - 10, 1);
  // Cửa phòng máy chiếu và cửa ra
  box(3.4, 1.3, .1, .8, 0, 6, 11.05); box(3.2, 1.1, .12, .25, 0, 6, 11.02, 1);
  for (const s of [-1, 1]) { box(2, 3.4, .1, .03, s * 8.6, 3.2, 11.06); box(1, .35, .05, .9, s * 8.6, 5.2, 11, 1); }
  for (let r = 0; r < 4; r++) {
    const z = 1 + r * 2.6, h = r * H;
    box(22, h + .2, 2.6, CARPET, 0, h / 2 - .1, z);
    box(1.8, .02, 2.6, DEEP, 0, h + .01, z);
    box(22, .03, .04, GOLD, 0, h, z - 1.3, 1);
    for (const x of [-5.8, -4.4, -3, -1.6, 1.6, 3, 4.4, 5.8]) {
      box(1, .26, .8, RED, x, h + .5, z); tube(x, h + .55, z - .4, .11, 1, 0, RED2);
      box(1.02, .9, .2, RED, x, h + .98, z + .45); tube(x, h + 1.42, z + .45, .13, 1.02, 0, RED2);
      box(.7, .26, .24, RED2, x, h + 1.3, z + .45); box(.8, .025, .02, GOLD, x, h + .95, z + .56, 1);
      box(.5, .3, .5, .04, x, h + .22, z);
      for (const s of [-.6, .6]) { box(.13, .55, .75, WOOD, x + s, h + .47, z + .05); tube(x + s, h + .77, z - .33, .09, .14, 0, GOLD); }
      seats.push({ x, z });
    }
  }
  return buf;
}
function sphere() {
  buf = [];
  const pt = (i, j) => { const u = i / 20, v = j / 14, a = u * Math.PI * 2, b = v * Math.PI; return { p: [Math.sin(a) * Math.sin(b), Math.cos(b), Math.cos(a) * Math.sin(b)], u, v }; };
  for (let i = 0; i < 20; i++) for (let j = 0; j < 14; j++)
    for (const q of [pt(i, j), pt(i, j + 1), pt(i + 1, j + 1), pt(i, j), pt(i + 1, j + 1), pt(i + 1, j)]) vert(q.p, q.p, 1, 0, q.u, q.v);
  return buf;
}

// ---------- WebGL ----------
const mesh = data => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW); return { b, n: data.length / 12 }; };
function texture(w, h, paint) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h);
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  return t;
}
const skin = (color, n) => texture(256, 128, g => {
  g.fillStyle = color; g.fillRect(0, 0, 256, 128);
  const n6 = parseInt(color.slice(1), 16), bright = (n6 >> 16) + (n6 >> 8 & 255) + (n6 & 255) > 380;
  g.fillStyle = g.strokeStyle = bright ? '#111' : '#fff'; g.lineWidth = 6;
  for (let x = 0; x < 256; x += 32) {
    if (n === 1) g.fillRect(x, 0, 12, 128);
    if (n === 2) for (let y = 0; y < 128; y += 32) g.fillRect(x + (y % 64 ? 16 : 0), y, 16, 32);
    if (n === 3) for (let y = 16; y < 128; y += 32) { g.beginPath(); g.arc(x + 16, y, 7, 0, 7); g.fill(); }
    if (n === 4) { g.font = '26px serif'; g.fillText('★', x, 50 + (x % 64)); }
  }
  if (n === 5) { for (const x of [108, 148]) { g.beginPath(); g.arc(x, 52, 7, 0, 7); g.fill(); } g.beginPath(); g.arc(128, 66, 24, .4, 2.75); g.stroke(); }
});
let world, ball, hole, signs = [], skinCache = {};
function draw(m, tex, at = [0, 0, 0], size = 1) {
  gl.bindBuffer(gl.ARRAY_BUFFER, m.b);
  [[3, 0], [3, 12], [3, 24], [1, 36], [2, 40]].forEach(([n, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 48, o); });
  gl.uniform4f(U.at, ...at, size);
  gl.uniform1f(U.tx, tex ? 1 : 0);
  if (tex) gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.drawArrays(gl.TRIANGLES, 0, m.n);
}
function build() {
  gl = canvas.getContext('webgl', { antialias: true, alpha: true });
  if (!gl) throw 0;
  const pr = gl.createProgram();
  const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s); };
  sh(gl.VERTEX_SHADER, `attribute vec3 p,n,c;attribute float e;attribute vec2 uv;uniform mat4 m;uniform vec4 at;uniform float dim;uniform mediump float tx;varying vec3 col;varying float k;varying vec2 t;
    void main(){vec3 w=p*at.w+at.xyz;vec3 L=vec3(0.,6.,-8.)-w;float d=length(L);
    float l=.22+dim*(.55+.35*max(n.y,0.))+max(dot(n,L/d),0.)*2.2/(1.+d*d*.012);
    k=mix(l,.25+.75*dim,e);if(tx>.5)k=max(k,.55);col=c;t=uv;gl_Position=m*vec4(w,1.);}`);
  sh(gl.FRAGMENT_SHADER, `precision mediump float;varying vec3 col;varying float k;varying vec2 t;uniform sampler2D s;uniform float tx,hole;
    void main(){if(hole>.5){gl_FragColor=vec4(0.);return;}vec3 c=tx>.5?texture2D(s,t).rgb:col;gl_FragColor=vec4(c*k,1.);}`);
  ['p', 'n', 'c', 'e', 'uv'].forEach((a, i) => gl.bindAttribLocation(pr, i, a));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(pr), ...gl.getAttachedShaders(pr).map(x => gl.getShaderInfoLog(x))); gl.useProgram(pr); gl.enable(gl.DEPTH_TEST);
  U = Object.fromEntries(['m', 'at', 'dim', 'tx', 'hole'].map(k => [k, gl.getUniformLocation(pr, k)]));
  world = mesh(room()); ball = mesh(sphere());
  buf = []; quad([-9, 1.34, -10], [9, 1.34, -10], [9, 11.46, -10], [-9, 11.46, -10], [0, 0, 1], 0); hole = mesh(buf);
  const board = (a, b, c, d, n, tex) => { buf = []; quad(a, b, c, d, n, 1, 1); signs.push([mesh(buf), tex]); };
  board([-5, 11.75, -9.9], [5, 11.75, -9.9], [5, 13.35, -9.9], [-5, 13.35, -9.9], [0, 0, 1], texture(1024, 164, g => {
    g.fillStyle = '#000'; g.fillRect(0, 0, 1024, 164); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 5; g.strokeRect(8, 8, 1008, 148);
    g.font = 'bold 96px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('★ KHANGLE CINE ★', 512, 86, 960);
  }));
  const poster = texture(256, 384, g => {
    g.fillStyle = '#000'; g.fillRect(0, 0, 256, 384);
    g.strokeStyle = '#c9c9cf'; g.lineWidth = 6; g.strokeRect(6, 6, 244, 372);
    g.drawImage(logo, 14, 129, 228, 125);
  });
  for (let z = -3.5; z <= 7; z += 5) for (const s of [-1, 1])
    board([s * 10.9, 4.1, z - s * 1.3], [s * 10.9, 4.1, z + s * 1.3], [s * 10.9, 7.9, z + s * 1.3], [s * 10.9, 7.9, z - s * 1.3], [-s, 0, 0], poster);
}
const mul = (a, b) => a.map((_, i) => [0, 1, 2, 3].reduce((s, k) => s + a[k * 4 + i % 4] * b[(i >> 2) * 4 + k], 0));
const project = (x, y, z) => { const q = [0, 1, 2, 3].map(i => VP[i] * x + VP[i + 4] * y + VP[i + 8] * z + VP[i + 12]); return { x: q[0] / Math.abs(q[3]), y: q[1] / Math.abs(q[3]), front: q[3] > 0 }; };

// ---------- người trong rạp ----------
const home = n => [19, 20, 18, 21, 11, 12, 10, 13, 17, 22, 9, 14][n % 12];
const seatOf = o => o.p ? o.p.s : home(o.n);
const taken = i => [...others.values()].some(o => seatOf(o) === i);
function sitAt(i) {
  if (!seats[i] || taken(i)) return;
  seat = seats[i]; me.x = seat.x; me.z = seat.z; yaw = 0; pitch = .17;
}
const nearest = () => {
  const d = i => Math.hypot(seats[i].x - me.x, seats[i].z - me.z);
  return seats.map((_, i) => i).filter(i => !taken(i)).sort((a, b) => d(a) - d(b))[0];
};
let rev = 0;
socket.on('peers', list => {
  rev++;
  for (const [id, o] of others) if (!list.some(m => m.id === id)) { o.tag?.remove(); others.delete(id); }
  for (const m of list) if (m.id === socket.id) myN = m.n; else others.set(m.id, { ...others.get(m.id), ...m });
  $('#who').textContent = list.map(m => (m.name || 'Khách ' + (m.n + 1)) + (m.host ? ' 👑' : '')).join(' · ');
});
socket.on('pos', ({ id, p }) => { const o = others.get(id); if (o) { o.p = p; rev++; } });

function drawOthers(w, h) {
  for (const o of others.values()) {
    const at = o.p && o.p.s < 0 ? o.p : seats[seatOf(o)] || me, y = floor(at.z) + 1.5;
    const tex = skinCache[o.color + o.skin] ||= skin(o.color, o.skin);
    draw(ball, tex, [at.x, y, at.z + .05], .42);
    o.tag ||= tags.appendChild(document.createElement('span'));
    const q = project(at.x, y + .6, at.z), out = !q.front || Math.abs(q.x) > .85, left = q.x < 0;
    o.tag.style.left = (out ? (left ? 70 : w - 70) : (q.x + 1) / 2 * w) + 'px';
    o.tag.style.top = (out ? h / 2 + o.n * 24 : Math.max(70, Math.min(h - 20, (1 - q.y) / 2 * h))) + 'px';
    o.tag.hidden = out || !!player?.playing();
    const name = (o.host ? '👑 ' : '') + (o.name || 'Khách ' + (o.n + 1));
    const text = name;
    if (o.tag.textContent !== text) o.tag.textContent = text;
  }
}
function frame(t) {
  if (!on) return;
  requestAnimationFrame(frame);
  const raw = t - last, dt = Math.min(raw / 1000 || 0, .05);
  last = t;
  const f = (keys.w ? 1 : 0) - (keys.s ? 1 : 0) - move.y, r = (keys.d ? 1 : 0) - (keys.a ? 1 : 0) + move.x;
  if (seat && Math.hypot(f, r) > .5) { me.z = seat.z - .85; seat = null; }
  if (!seat) {
    const v = 3.5 * dt, s = Math.sin(yaw), c = Math.cos(yaw);
    me.x = Math.max(-9, Math.min(9, me.x + (r * c - f * s) * v));
    me.z = Math.max(-8, Math.min(16.6, me.z - (f * c + r * s) * v));
    // Sau hàng cuối chỉ đi được qua cửa hành lang
    if (me.z > 10.8) Math.abs(me.x) > 1.2 ? me.z = 10.8 : me.x = Math.max(-1.2, Math.min(1.2, me.x));
  }
  eye += (floor(me.z) + (seat ? 1.6 : 2) - eye) * Math.min(1, dt * 8);
  const off = light ? light === 2 : player?.playing();
  dim += ((off ? .06 : 1) - dim) * Math.min(1, dt * 2);
  const label = seat ? 'Đứng dậy' : 'Ngồi';
  if (sit.textContent !== label) sit.textContent = label;
  if (t - sentAt > 150) {
    const p = { x: +me.x.toFixed(2), z: +me.z.toFixed(2), s: seat ? seats.indexOf(seat) : -1 }, s = JSON.stringify(p);
    if (s !== sent) { socket.emit('pos', p); sent = s; sentAt = t; }
  }
  const w = view.clientWidth, h = view.clientHeight;
  const key = [me.x, me.z, eye.toFixed(3), yaw, pitch, dim.toFixed(2), w, h, rev, scale].join();
  if (key === lastKey) return; // không có gì đổi thì khỏi vẽ, đỡ nóng máy
  // Máy yếu: tự giảm độ phân giải
  if (raw > 34 && raw < 200 && ++slow > 30 && scale > .75) { scale -= .25; slow = 0; }
  lastKey = key;
  const cw = Math.round(w * scale), ch = Math.round(h * scale);
  if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; gl.viewport(0, 0, cw, ch); }
  const asp = w / h, fov = Math.min(95, Math.max(62, 2 * Math.atan(.75 / asp) * 180 / Math.PI)), k = 1 / Math.tan(fov * Math.PI / 360);
  P = [k / asp, 0, 0, 0, 0, k, 0, 0, 0, 0, -1.002, -1, 0, 0, -.2002, 0];
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  V = mul(mul([1, 0, 0, 0, 0, cp, -sp, 0, 0, sp, cp, 0, 0, 0, 0, 1], [cy, 0, sy, 0, 0, 1, 0, 0, -sy, 0, cy, 0, 0, 0, 0, 1]), [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -me.x, -eye, -me.z, 1]);
  VP = mul(P, V);
  gl.uniformMatrix4fv(U.m, false, VP);
  gl.uniform1f(U.dim, dim);
  gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.uniform1f(U.hole, 1); draw(hole); gl.uniform1f(U.hole, 0);
  draw(world);
  signs.forEach(([m, tex]) => draw(m, tex));
  drawOthers(w, h);
  const focal = k * h / 2, css = V.map((v, i) => (i >= 12 && i < 15 ? v * 100 : v) * (i % 4 === 1 ? -1 : 1));
  persp.style.perspective = focal + 'px';
  cam.style.width = w + 'px'; cam.style.height = h + 'px';
  cam.style.transform = `translateZ(${focal}px) matrix3d(${css}) translate(${w / 2}px,${h / 2}px)`;
  stage.style.left = stage.style.top = '0';
  stage.style.transform = 'translate(-50%,-50%) matrix3d(1,0,0,0,0,-1,0,0,0,0,1,0,0,640,-1000,1)';
}

$('#mode').onclick = () => {
  if (!gl) try { build(); } catch { gl = null; return note('Máy này không hỗ trợ 3D.'); }
  on = !on;
  document.body.classList.toggle('cine', on);
  canvas.hidden = joy.hidden = sit.hidden = tags.hidden = !on;
  $('#mode').textContent = on ? '2D' : 'Rạp 3D';
  $('#panel').hidden = true;
  lastKey = sent = '';
  if (on) requestAnimationFrame(frame);
  else { [persp, cam, stage].forEach(e => e.removeAttribute('style')); socket.emit('pos', null); }
};
$('#light').onclick = e => { light = (light + 1) % 3; e.target.textContent = 'Đèn: ' + ['tự động', 'bật', 'tắt'][light]; };
sit.onclick = () => { if (seat) { me.z = seat.z - .85; seat = null; } else sitAt(nearest()); };
// Cần điều khiển
let joyId = null;
const stick = e => {
  const b = joy.getBoundingClientRect();
  let x = (e.clientX - b.left - 60) / 45, y = (e.clientY - b.top - 60) / 45;
  const l = Math.max(1, Math.hypot(x, y));
  move = { x: x / l, y: y / l };
  $('#knob').style.transform = `translate(${move.x * 35}px,${move.y * 35}px)`;
};
joy.onpointerdown = e => { joyId = e.pointerId; joy.setPointerCapture(joyId); stick(e); };
joy.onpointermove = e => { if (e.pointerId === joyId) stick(e); };
joy.onpointerup = joy.onpointercancel = () => { joyId = null; move = { x: 0, y: 0 }; $('#knob').style.transform = ''; };
// Vuốt để nhìn quanh, chạm ghế để ngồi
let finger = null, px = 0, py = 0, moved = 0;
canvas.onpointerdown = e => { finger = e.pointerId; px = e.clientX; py = e.clientY; moved = 0; canvas.setPointerCapture(finger); $('#panel').hidden = true; };
canvas.onpointermove = e => {
  if (e.pointerId !== finger) return;
  const dx = e.clientX - px, dy = e.clientY - py;
  moved += Math.abs(dx) + Math.abs(dy);
  yaw -= dx * .005; pitch = Math.max(-.7, Math.min(.7, pitch - dy * .004));
  px = e.clientX; py = e.clientY;
};
canvas.onpointercancel = () => finger = null;
canvas.onpointerup = e => {
  finger = null;
  if (moved > 10) return;
  const b = canvas.getBoundingClientRect();
  let best = 50, hit = -1;
  seats.forEach((s, i) => {
    const q = project(s.x, floor(s.z) + 1, s.z + .3);
    const d = Math.hypot((q.x + 1) / 2 * b.width - e.clientX + b.left, (1 - q.y) / 2 * b.height - e.clientY + b.top);
    if (q.front && d < best) { best = d; hit = i; }
  });
  if (hit >= 0) sitAt(hit);
};
const key = (e, v) => { if (e.target.tagName !== 'INPUT') keys[e.key.toLowerCase()] = v; };
addEventListener('keydown', e => key(e, true));
addEventListener('keyup', e => key(e, false));
})();
