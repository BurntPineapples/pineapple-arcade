(function () {
  function clamp(value, min, max) {
    return value > max ? max : value < min ? min : value;
  }

  function rand(min, max) {
    return Math.floor(Math.random() * (max + 1 - min) + min);
  }

  function choice(values) {
    return values[rand(0, values.length - 1)];
  }

  // This music has been exported by SoundBox. You can use it with
  // http://sb.bitsnbites.eu/player-small.js in your own product.

  // See http://sb.bitsnbites.eu/demo.html for an example of how to
  // use it in a demo.

  // Song data
  var songs$1 = songs = {
    // http://sb.bitsnbites.eu/?data=U0JveAwC7cmhDYAwFEXRXwg1aDxzMA-D1BEsBFPBMii2onOQc8TNS94-RTOnWEv0b2l7yEvrk1O3tePMY04Rx1XvGgAAAAAAAPAHHw
    konamiCode: {
      songData: [
        { // Instrument 0
          i: [
          0, // OSC1_WAVEFORM
          100, // OSC1_VOL
          128, // OSC1_SEMI
          0, // OSC1_XENV
          3, // OSC2_WAVEFORM
          201, // OSC2_VOL
          128, // OSC2_SEMI
          0, // OSC2_DETUNE
          0, // OSC2_XENV
          0, // NOISE_VOL
          5, // ENV_ATTACK
          6, // ENV_SUSTAIN
          58, // ENV_RELEASE
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          195, // LFO_AMT
          6, // LFO_FREQ
          1, // LFO_FX_FREQ
          2, // FX_FILTER
          135, // FX_FREQ
          0, // FX_RESONANCE
          0, // FX_DIST
          32, // FX_DRIVE
          147, // FX_PAN_AMT
          6, // FX_PAN_FREQ
          11, // FX_DELAY_AMT
          6 // FX_DELAY_TIME
          ],
          // Patterns
          p: [1],
          // Columns
          c: [
            {n: [146,149,154,158,154],
              f: []}
          ]
        },
      ],
      rowLen: 5513,   // In sample lengths
      patternLen: 32,  // Rows per pattern
      endPattern: 0,  // End pattern
      numChannels: 1  // Number of channels
    },
    // http://sb.bitsnbites.eu/?data=U0JveAwC7dzLaxNBHMDx306227Raa2zWR6ttan2ilkotolZ68FFQCr4QhQpCoYpFVFSsenCxh4CPlhKV2iD14EHQi6eCVw_qSfHg31AEL_4DddokNk4ei9bFkH4_m9_OzuxkMlmyy2aW3d0RkTUSC6vznoS-eaJFW_TsnWOpyTHZnrDP2ZYqNsV17WEdIzoSOsx80NzM3BV37jWndna9nkdkWVTclbKqQRqbmtdv2rKtvWPn7k6zv090jOtI6pjI-4n_1kz_3bxmvpFIl17ffex079m-_oFLVwfvDMUfjj5OTrx4-VreyKRf6wAAAAAAAAAAAPhT6rMn6qNn6cVH-_RsqVhKBjuaI_YJRyRkZ09V1euycn4tI1iX_CoEzE1dqRQ39_rfbImllISULRXiOE5luDJcXVMbiS5fWb-6SVo2tbaVQP-Lauvac6Dn1Nn-K0Mjz16-fTc40Husu7N1Y2PdogpbWX6tA-Xthl-FgLnzPP6UQP-L4vgDAAAAIOORXwUAAEqQOf52M2-t4LjzHD9Uhz1RJ7ywyOK3e1NNKumR2PHQXVukwsmeKsNrs3LF-wWUtz6_CgHL2d8zu3x6UdlO1ZJofdOG1rb2jp17DnQf6jkip_ouXLkVv594-qzk-m8W_Pg-9fXD5Ivk6NBg_8nurl2yo23rusYVkZpqx1aWJQN-HxAws__Gd_Dd_qXW_z_d_gAAAAAAAEApM8ffLuatFRxz_M0Yg_MdP8R_tsuTkI6Zq2Q9knpaY51IbNr5NDs4urox_1S0TQAAAAAAAAALXNyn_F6B9Zny4QLrR9Lp7QLrC5UvNEFt_wfplO0PoFwpmX1ao16qdaJ6fsa2QgffV8fuquacu8pq0nIaAQAAWBCS408SxcLv_QAAAAAAAH4SyfFfr4nUoMNveb_3Y56ee5YOsb7YlZt1ttO21LRIbG9F7NeVs2ZDkdYAAAAAAAAAAEBZMO9dLHQvI1BWpq9ZOsQS22lJlaglIrHsKg21v095WgEAAAAClvuPLZ6nFAAAoHzkG7Hm7AcAgGCp655YvZ6Sukh0v863K0tNXZbYq9BRO7teS1Pdqpko0AwAAAAAIDCZx7GMpdPH6XQ0nSaMdNhIAeBvjfuk5vFn1EgB4G8VOt5kzoM4_0E5M3_fZmruH2NGivn5CQ
    markSparlingSong: {
      songData: [
        { // Instrument 0
          i: [
          2, // OSC1_WAVEFORM
          104, // OSC1_VOL
          128, // OSC1_SEMI
          0, // OSC1_XENV
          3, // OSC2_WAVEFORM
          234, // OSC2_VOL
          128, // OSC2_SEMI
          0, // OSC2_DETUNE
          0, // OSC2_XENV
          0, // NOISE_VOL
          0, // ENV_ATTACK
          20, // ENV_SUSTAIN
          35, // ENV_RELEASE
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          195, // LFO_AMT
          6, // LFO_FREQ
          1, // LFO_FX_FREQ
          2, // FX_FILTER
          183, // FX_FREQ
          152, // FX_RESONANCE
          0, // FX_DIST
          49, // FX_DRIVE
          147, // FX_PAN_AMT
          4, // FX_PAN_FREQ
          103, // FX_DELAY_AMT
          4 // FX_DELAY_TIME
          ],
          // Patterns
          p: [1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,2],
          // Columns
          c: [
            {n: [135,,,,142,,,,143,,,,147,,,,135,,,,142,,,,143,,,,147],
             f: [21,,,,,,21,,,21,,21,21,,21,21,,21,21,,21,21,21,21,21,21,21,21,21,21,21,21,15,,,,,,15,,,17,,18,20,,21,24,,25,27,,30,31,33,37,40,43,45,51,53,55,58,60]},
            {n: [135,,,,142,,,,143,,,,147,,,,150,,,,154,,,,155,,,,159],
             f: [21,,,,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,,21,,21,,,63,,,,71,82,89,92,96,99,102,107,111,115,120,127,131,135,141,145,149,155,159,164,168,172,,177,,183]}
          ]
        },
        { // Instrument 1
          i: [
          2, // OSC1_WAVEFORM
          208, // OSC1_VOL
          128, // OSC1_SEMI
          0, // OSC1_XENV
          2, // OSC2_WAVEFORM
          201, // OSC2_VOL
          128, // OSC2_SEMI
          1, // OSC2_DETUNE
          0, // OSC2_XENV
          0, // NOISE_VOL
          0, // ENV_ATTACK
          148, // ENV_SUSTAIN
          67, // ENV_RELEASE
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          16, // LFO_AMT
          0, // LFO_FREQ
          1, // LFO_FX_FREQ
          2, // FX_FILTER
          0, // FX_FREQ
          120, // FX_RESONANCE
          53, // FX_DIST
          33, // FX_DRIVE
          17, // FX_PAN_AMT
          4, // FX_PAN_FREQ
          84, // FX_DELAY_AMT
          6 // FX_DELAY_TIME
          ],
          // Patterns
          p: [,,3,4,3,4,3,4,3,4,3,4,3,4,3,4,9,10,36,4,3,4,3,4,3,4,3,4,3,4],
          // Columns
          c: [
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [111],
             f: [21,21,21,,21,21,21,,21,,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,,21,21,21,21,1,2,2,,3,2,4,,5,,6,6,6,7,8,7,8,10,13,15,17,20,22,24,26,28,31,,35,40,46,48]},
            {n: [111],
             f: [21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,48,63,59,69,77,88,96,102,113,131,143,157,168,186,195,120,107,92,82,71,60,46,39,30,19,11,5,4,2,1]},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [119],
             f: [21,21,21,,21,21,21,,21,,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,,21,21,21,21,1,2,2,,3,2,4,,5,,6,6,6,7,8,7,8,10,13,15,17,20,22,24,26,28,31,,35,40,46,48]},
            {n: [119],
             f: [21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,48,63,59,69,77,88,96,102,113,131,143,157,168,186,195,120,107,92,82,71,60,46,39,30,19,11,5,4,2,1]},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [148],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [119,,,,,,,,,,,,,,,,121],
             f: [21,21,21,,21,21,21,,21,,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,,21,21,21,21,1,2,2,,3,2,4,,5,,6,6,6,7,8,7,8,10,13,15,17,20,22,24,26,28,31,,35,40,46,48]}
          ]
        },
        { // Instrument 2
          i: [
          2, // OSC1_WAVEFORM
          75, // OSC1_VOL
          128, // OSC1_SEMI
          0, // OSC1_XENV
          2, // OSC2_WAVEFORM
          84, // OSC2_VOL
          128, // OSC2_SEMI
          8, // OSC2_DETUNE
          0, // OSC2_XENV
          0, // NOISE_VOL
          12, // ENV_ATTACK
          186, // ENV_SUSTAIN
          61, // ENV_RELEASE
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          0, // LFO_AMT
          0, // LFO_FREQ
          0, // LFO_FX_FREQ
          2, // FX_FILTER
          0, // FX_FREQ
          77, // FX_RESONANCE
          0, // FX_DIST
          32, // FX_DRIVE
          83, // FX_PAN_AMT
          3, // FX_PAN_FREQ
          130, // FX_DELAY_AMT
          4 // FX_DELAY_TIME
          ],
          // Patterns
          p: [,,5,6,5,6,5,6,5,6,5,6,5,6,5,6,7,8,34,6,5,6,5,6,5,6,5,6,5,6],
          // Columns
          c: [
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [99],
             f: [21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,,21,21,21,21,21,21,21,21,21,21,,2,4,6,9,14,20,26,31,38,46,48,51,53,55,59,69,71,74,77,80,,88,99,106,113,122,135,139,147,153,157]},
            {n: [99],
             f: [21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,242,237,232,214,200,183,164,155,145,131,120,102,86,71,63,57,,52,48,44,36,30,23,17,13,10,6,4,2,1,1]},
            {n: [107],
             f: [21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,,21,21,21,21,21,21,21,21,21,21,,2,4,6,9,14,20,26,31,38,46,48,51,53,55,59,69,71,74,77,80,,88,99,106,113,122,135,139,147,153,157]},
            {n: [107],
             f: [21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,242,237,232,214,200,183,164,155,145,131,120,102,86,71,63,57,,52,48,44,36,30,23,17,13,10,6,4,2,1,1]},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [107,,,,,,,,,,,,,,,,109],
             f: [21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,,21,21,21,21,21,21,21,21,21,21,,2,4,6,9,14,20,26,31,38,46,48,51,53,55,59,69,71,74,77,80,,88,99,106,113,122,135,139,147,153,157]}
          ]
        },
        { // Instrument 3
          i: [
          0, // OSC1_WAVEFORM
          57, // OSC1_VOL
          128, // OSC1_SEMI
          0, // OSC1_XENV
          3, // OSC2_WAVEFORM
          57, // OSC2_VOL
          128, // OSC2_SEMI
          0, // OSC2_DETUNE
          0, // OSC2_XENV
          0, // NOISE_VOL
          5, // ENV_ATTACK
          6, // ENV_SUSTAIN
          77, // ENV_RELEASE
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          195, // LFO_AMT
          6, // LFO_FREQ
          1, // LFO_FX_FREQ
          2, // FX_FILTER
          19, // FX_FREQ
          0, // FX_RESONANCE
          0, // FX_DIST
          32, // FX_DRIVE
          255, // FX_PAN_AMT
          6, // FX_PAN_FREQ
          207, // FX_DELAY_AMT
          1 // FX_DELAY_TIME
          ],
          // Patterns
          p: [,,,,28,30,28,30,28,30,28,30,28,30,28,30,28,30,28,30,28,30,28,30,28,30,28,30],
          // Columns
          c: [
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [135,,,,,,,,,,,,,,,,,,,,,,,,135,,,,,,,,138,,,,,,,,,,,,,,,,,,,,,,,,138,,,,,,,,142,,,,,,,,,,,,,,,,,,,,,,,,143,,,,,,,,123,,,,,,,,,,,,,,,,,,,,,,,,123],
             f: []},
            {n: [],
             f: []},
            {n: [135,,,,,,,,,,,,,,,,,,,,,,,,135,,,,,,,,138,,,,,,,,,,,,,,,,,,,,,,,,138,,,,,,,,142,,,,,,,,,,,,,,,,,,,,,,,,140,,,,,,,,123,,,,,,,,,,,,,,,,,,,,,,,,123],
             f: []}
          ]
        },
        { // Instrument 4
          i: [
          2, // OSC1_WAVEFORM
          0, // OSC1_VOL
          128, // OSC1_SEMI
          0, // OSC1_XENV
          2, // OSC2_WAVEFORM
          201, // OSC2_VOL
          128, // OSC2_SEMI
          0, // OSC2_DETUNE
          0, // OSC2_XENV
          0, // NOISE_VOL
          15, // ENV_ATTACK
          6, // ENV_SUSTAIN
          20, // ENV_RELEASE
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          93, // LFO_AMT
          4, // LFO_FREQ
          1, // LFO_FX_FREQ
          3, // FX_FILTER
          70, // FX_FREQ
          199, // FX_RESONANCE
          10, // FX_DIST
          32, // FX_DRIVE
          130, // FX_PAN_AMT
          2, // FX_PAN_FREQ
          33, // FX_DELAY_AMT
          6 // FX_DELAY_TIME
          ],
          // Patterns
          p: [,,,,,,,,,,,,,,,,13,13,13,13,13,13,13,13],
          // Columns
          c: [
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [155,154,150,147,155,154,150,147,155,154,150,147,155,154,150,147,155,154,150,147,155,154,150,147,155,154,150,147,155,154,150,147],
             f: []}
          ]
        },
        { // Instrument 5
          i: [
          0, // OSC1_WAVEFORM
          160, // OSC1_VOL
          128, // OSC1_SEMI
          1, // OSC1_XENV
          0, // OSC2_WAVEFORM
          160, // OSC2_VOL
          128, // OSC2_SEMI
          0, // OSC2_DETUNE
          1, // OSC2_XENV
          210, // NOISE_VOL
          4, // ENV_ATTACK
          7, // ENV_SUSTAIN
          41, // ENV_RELEASE
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          60, // LFO_AMT
          4, // LFO_FREQ
          1, // LFO_FX_FREQ
          2, // FX_FILTER
          255, // FX_FREQ
          0, // FX_RESONANCE
          0, // FX_DIST
          32, // FX_DRIVE
          61, // FX_PAN_AMT
          5, // FX_PAN_FREQ
          32, // FX_DELAY_AMT
          6 // FX_DELAY_TIME
          ],
          // Patterns
          p: [,,,,,,,,33,33,33,33,33,33,33,33,33,33,33,33,33,33,33,33],
          // Columns
          c: [
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [,,,,,,,,135,,,,,,,,,,,,,,,,135],
             f: []}
          ]
        },
        { // Instrument 6
          i: [
          0, // OSC1_WAVEFORM
          255, // OSC1_VOL
          116, // OSC1_SEMI
          1, // OSC1_XENV
          0, // OSC2_WAVEFORM
          255, // OSC2_VOL
          116, // OSC2_SEMI
          0, // OSC2_DETUNE
          1, // OSC2_XENV
          0, // NOISE_VOL
          4, // ENV_ATTACK
          6, // ENV_SUSTAIN
          35, // ENV_RELEASE
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          0, // LFO_AMT
          0, // LFO_FREQ
          0, // LFO_FX_FREQ
          2, // FX_FILTER
          14, // FX_FREQ
          0, // FX_RESONANCE
          0, // FX_DIST
          32, // FX_DRIVE
          0, // FX_PAN_AMT
          0, // FX_PAN_FREQ
          0, // FX_DELAY_AMT
          0 // FX_DELAY_TIME
          ],
          // Patterns
          p: [,,,,,,,,27,15,27,15,27,15,27,15,27,15,27,15,27,15,27,15],
          // Columns
          c: [
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [135,,,,,,,,,,,,,,,,135,,135,,,,135],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [135,,,,,,,,,,,,,,,,135,,,,135],
             f: []}
          ]
        },
        { // Instrument 7
          i: [
          2, // OSC1_WAVEFORM
          117, // OSC1_VOL
          128, // OSC1_SEMI
          0, // OSC1_XENV
          1, // OSC2_WAVEFORM
          92, // OSC2_VOL
          128, // OSC2_SEMI
          2, // OSC2_DETUNE
          0, // OSC2_XENV
          19, // NOISE_VOL
          17, // ENV_ATTACK
          20, // ENV_SUSTAIN
          68, // ENV_RELEASE
          0, // ARP_CHORD
          0, // ARP_SPEED
          0, // LFO_WAVEFORM
          51, // LFO_AMT
          2, // LFO_FREQ
          1, // LFO_FX_FREQ
          2, // FX_FILTER
          232, // FX_FREQ
          112, // FX_RESONANCE
          0, // FX_DIST
          32, // FX_DRIVE
          171, // FX_PAN_AMT
          3, // FX_PAN_FREQ
          81, // FX_DELAY_AMT
          4 // FX_DELAY_TIME
          ],
          // Patterns
          p: [,,,,,,,,,,,,35,31,19,25,35,31,19,25],
          // Columns
          c: [
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [150,,,,,,,,152,,,,,,,,149,,,,,,,,145,,,,,,,,147,,,,,,,,147,,,,,,,,142,,,,,,,,142],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [154,,,,,,,,154,,,,,,,,154,,,,,,,,154,,,,,,,,147,,,,,,,,147,,,,,,,,145,,,,,,,,145],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [154,,,,,,,,154,,,,,,,,147,,,,,,,,149,,,,,,,,147,,,,,,,,147,,,,,,,,142,,,,,,,,142],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [],
             f: []},
            {n: [147,,,,,,,,147,,,,,,,,147,,,,,,,,147,,,,,,,,154,,,,,,,,154,,,,,,,,152,,,,,,,,152],
             f: []}
          ]
        },
      ],
      rowLen: 4410,   // In sample lengths
      patternLen: 32,  // Rows per pattern
      endPattern: 29,  // End pattern
      numChannels: 8  // Number of channels
    }
  };

  /* -*- mode: javascript; tab-width: 4; indent-tabs-mode: nil; -*-
  *
  * Copyright (c) 2011-2013 Marcus Geelnard
  *
  * This software is provided 'as-is', without any express or implied
  * warranty. In no event will the authors be held liable for any damages
  * arising from the use of this software.
  *
  * Permission is granted to anyone to use this software for any purpose,
  * including commercial applications, and to alter it and redistribute it
  * freely, subject to the following restrictions:
  *
  * 1. The origin of this software must not be misrepresented; you must not
  *    claim that you wrote the original software. If you use this software
  *    in a product, an acknowledgment in the product documentation would be
  *    appreciated but is not required.
  *
  * 2. Altered source versions must be plainly marked as such, and must not be
  *    misrepresented as being the original software.
  *
  * 3. This notice may not be removed or altered from any source
  *    distribution.
  *
  */

  // only change to original SoundBox source code is exporting CPlayer so it can be loaded via ES6 imports
  var CPlayer$1 = CPlayer = function() {

      //--------------------------------------------------------------------------
      // Private methods
      //--------------------------------------------------------------------------

      // Oscillators
      var osc_sin = function (value) {
          return Math.sin(value * 6.283184);
      };

      var osc_saw = function (value) {
          return 2 * (value % 1) - 1;
      };

      var osc_square = function (value) {
          return (value % 1) < 0.5 ? 1 : -1;
      };

      var osc_tri = function (value) {
          var v2 = (value % 1) * 4;
          if(v2 < 2) return v2 - 1;
          return 3 - v2;
      };

      var getnotefreq = function (n) {
          // 174.61.. / 44100 = 0.003959503758 (F3)
          return 0.003959503758 * Math.pow(2, (n - 128) / 12);
      };

      var createNote = function (instr, n, rowLen) {
          var osc1 = mOscillators[instr.i[0]],
              o1vol = instr.i[1],
              o1xenv = instr.i[3],
              osc2 = mOscillators[instr.i[4]],
              o2vol = instr.i[5],
              o2xenv = instr.i[8],
              noiseVol = instr.i[9],
              attack = instr.i[10] * instr.i[10] * 4,
              sustain = instr.i[11] * instr.i[11] * 4,
              release = instr.i[12] * instr.i[12] * 4,
              releaseInv = 1 / release,
              arp = instr.i[13],
              arpInterval = rowLen * Math.pow(2, 2 - instr.i[14]);

          var noteBuf = new Int32Array(attack + sustain + release);

          // Re-trig oscillators
          var c1 = 0, c2 = 0;

          // Local variables.
          var j, j2, e, t, rsample, o1t, o2t;

          // Generate one note (attack + sustain + release)
          for (j = 0, j2 = 0; j < attack + sustain + release; j++, j2++) {
              if (j2 >= 0) {
                  // Switch arpeggio note.
                  arp = (arp >> 8) | ((arp & 255) << 4);
                  j2 -= arpInterval;

                  // Calculate note frequencies for the oscillators
                  o1t = getnotefreq(n + (arp & 15) + instr.i[2] - 128);
                  o2t = getnotefreq(n + (arp & 15) + instr.i[6] - 128) * (1 + 0.0008 * instr.i[7]);
              }

              // Envelope
              e = 1;
              if (j < attack) {
                  e = j / attack;
              } else if (j >= attack + sustain) {
                  e -= (j - attack - sustain) * releaseInv;
              }

              // Oscillator 1
              t = o1t;
              if (o1xenv) {
                  t *= e * e;
              }
              c1 += t;
              rsample = osc1(c1) * o1vol;

              // Oscillator 2
              t = o2t;
              if (o2xenv) {
                  t *= e * e;
              }
              c2 += t;
              rsample += osc2(c2) * o2vol;

              // Noise oscillator
              if (noiseVol) {
                  rsample += (2 * Math.random() - 1) * noiseVol;
              }

              // Add to (mono) channel buffer
              noteBuf[j] = (80 * rsample * e) | 0;
          }

          return noteBuf;
      };


      //--------------------------------------------------------------------------
      // Private members
      //--------------------------------------------------------------------------

      // Array of oscillator functions
      var mOscillators = [
          osc_sin,
          osc_square,
          osc_saw,
          osc_tri
      ];

      // Private variables set up by init()
      var mSong, mLastRow, mCurrentCol, mNumWords, mMixBuf;


      //--------------------------------------------------------------------------
      // Initialization
      //--------------------------------------------------------------------------

      this.init = function (song) {
          // Define the song
          mSong = song;

          // Init iteration state variables
          mLastRow = song.endPattern;
          mCurrentCol = 0;

          // Prepare song info
          mNumWords =  song.rowLen * song.patternLen * (mLastRow + 1) * 2;

          // Create work buffer (initially cleared)
          mMixBuf = new Int32Array(mNumWords);
      };


      //--------------------------------------------------------------------------
      // Public methods
      //--------------------------------------------------------------------------

      // Generate audio data for a single track
      this.generate = function () {
          // Local variables
          var i, j, p, row, col, n, cp,
              k, t, rsample, rowStartSample, f;

          // Put performance critical items in local variables
          var chnBuf = new Int32Array(mNumWords),
              instr = mSong.songData[mCurrentCol],
              rowLen = mSong.rowLen,
              patternLen = mSong.patternLen;

          // Clear effect state
          var low = 0, band = 0, high;
          var lsample, filterActive = false;

          // Clear note cache.
          var noteCache = [];

           // Patterns
           for (p = 0; p <= mLastRow; ++p) {
              cp = instr.p[p];

              // Pattern rows
              for (row = 0; row < patternLen; ++row) {
                  // Execute effect command.
                  var cmdNo = cp ? instr.c[cp - 1].f[row] : 0;
                  if (cmdNo) {
                      instr.i[cmdNo - 1] = instr.c[cp - 1].f[row + patternLen] || 0;

                      // Clear the note cache since the instrument has changed.
                      if (cmdNo < 16) {
                          noteCache = [];
                      }
                  }

                  // Put performance critical instrument properties in local variables
                  var oscLFO = mOscillators[instr.i[15]],
                      lfoAmt = instr.i[16] / 512,
                      lfoFreq = Math.pow(2, instr.i[17] - 9) / rowLen,
                      fxLFO = instr.i[18],
                      fxFilter = instr.i[19],
                      fxFreq = instr.i[20] * 43.23529 * 3.141592 / 44100,
                      q = 1 - instr.i[21] / 255,
                      dist = instr.i[22] * 1e-5,
                      drive = instr.i[23] / 32,
                      panAmt = instr.i[24] / 512,
                      panFreq = 6.283184 * Math.pow(2, instr.i[25] - 9) / rowLen,
                      dlyAmt = instr.i[26] / 255,
                      dly = instr.i[27] * rowLen & ~1;  // Must be an even number

                  // Calculate start sample number for this row in the pattern
                  rowStartSample = (p * patternLen + row) * rowLen;

                  // Generate notes for this pattern row
                  for (col = 0; col < 4; ++col) {
                      n = cp ? instr.c[cp - 1].n[row + col * patternLen] : 0;
                      if (n) {
                          if (!noteCache[n]) {
                              noteCache[n] = createNote(instr, n, rowLen);
                          }

                          // Copy note from the note cache
                          var noteBuf = noteCache[n];
                          for (j = 0, i = rowStartSample * 2; j < noteBuf.length; j++, i += 2) {
                            chnBuf[i] += noteBuf[j];
                          }
                      }
                  }

                  // Perform effects for this pattern row
                  for (j = 0; j < rowLen; j++) {
                      // Dry mono-sample
                      k = (rowStartSample + j) * 2;
                      rsample = chnBuf[k];

                      // We only do effects if we have some sound input
                      if (rsample || filterActive) {
                          // State variable filter
                          f = fxFreq;
                          if (fxLFO) {
                              f *= oscLFO(lfoFreq * k) * lfoAmt + 0.5;
                          }
                          f = 1.5 * Math.sin(f);
                          low += f * band;
                          high = q * (rsample - band) - low;
                          band += f * high;
                          rsample = fxFilter == 3 ? band : fxFilter == 1 ? high : low;

                          // Distortion
                          if (dist) {
                              rsample *= dist;
                              rsample = rsample < 1 ? rsample > -1 ? osc_sin(rsample*.25) : -1 : 1;
                              rsample /= dist;
                          }

                          // Drive
                          rsample *= drive;

                          // Is the filter active (i.e. still audiable)?
                          filterActive = rsample * rsample > 1e-5;

                          // Panning
                          t = Math.sin(panFreq * k) * panAmt + 0.5;
                          lsample = rsample * (1 - t);
                          rsample *= t;
                      } else {
                          lsample = 0;
                      }

                      // Delay is always done, since it does not need sound input
                      if (k >= dly) {
                          // Left channel = left + right[-p] * t
                          lsample += chnBuf[k-dly+1] * dlyAmt;

                          // Right channel = right + left[-p] * t
                          rsample += chnBuf[k-dly] * dlyAmt;
                      }

                      // Store in stereo channel buffer (needed for the delay effect)
                      chnBuf[k] = lsample | 0;
                      chnBuf[k+1] = rsample | 0;

                      // ...and add to stereo mix buffer
                      mMixBuf[k] += lsample | 0;
                      mMixBuf[k+1] += rsample | 0;
                  }
              }
          }

          // Next iteration. Return progress (1.0 == done!).
          mCurrentCol++;
          return mCurrentCol / mSong.numChannels;
      };

      // Create a WAVE formatted Uint8Array from the generated audio data
      this.createWave = function() {
          // Create WAVE header
          var headerLen = 44;
          var l1 = headerLen + mNumWords * 2 - 8;
          var l2 = l1 - 36;
          var wave = new Uint8Array(headerLen + mNumWords * 2);
          wave.set(
              [82,73,70,70,
               l1 & 255,(l1 >> 8) & 255,(l1 >> 16) & 255,(l1 >> 24) & 255,
               87,65,86,69,102,109,116,32,16,0,0,0,1,0,2,0,
               68,172,0,0,16,177,2,0,4,0,16,0,100,97,116,97,
               l2 & 255,(l2 >> 8) & 255,(l2 >> 16) & 255,(l2 >> 24) & 255]
          );

          // Append actual wave data
          for (var i = 0, idx = headerLen; i < mNumWords; ++i) {
              // Note: We clamp here
              var y = mMixBuf[i];
              y = y < -32767 ? -32767 : (y > 32767 ? 32767 : y);
              wave[idx++] = y & 255;
              wave[idx++] = (y >> 8) & 255;
          }

          // Return the WAVE formatted typed array
          return wave;
      };

      // Get n samples of wave data at time t [s]. Wave data in range [-2,2].
      this.getData = function(t, n) {
          var i = 2 * Math.floor(t * 44100);
          var d = new Array(n);
          for (var j = 0; j < 2*n; j += 1) {
              var k = i + j;
              d[j] = t > 0 && k < mMixBuf.length ? mMixBuf[k] / 32768 : 0;
          }
          return d;
      };
  };

  const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
  let konamiIndex = 0;

  // GAMEPLAY VARIABLES

  const LOADING_SCREEN = 0;
  const TITLE_SCREEN = 1;
  const LEVEL_SCREEN = 2;
  const GAME_SCREEN = 3;
  const END_SCREEN = 4;
  let screen = LOADING_SCREEN;

  let lost = false;
  let won = false;
  let currentLevel = 0;
  let hero;
  let entities;
  let raised = [];
  let looseCondition;
  let winCondition;
  let endTime;
  let nbSubSunk = 0;
  const levels = [
    // #1 (tutorial)
    {
      mission: [
        'enemy mine drifted into perimeter. destroy it.',
        'turn off sonar to evade torpedos.'
      ],
      looseCondition: [
        ['player', 0.66, 0.66],
      ],
      otherEntities: [
        ['rock', 0.5, 0.5]
      ],
      winCondition: [
        ['mine',0.33, 0.33],
      ],
    },
    // #2
    {
      mission: [
        'enemy subs entered perimeter. sink them all.',
      ],
      looseCondition: [
        ['player', 0.9, 0.9],
      ],
      otherEntities: [
        ['rock', 0.35, 0],
        ['rock', 0.65, 0.75],
        ['rock', 0, 0.65],
        ['rock', 1, 0.375],
      ],
      winCondition: [
        ['sub', 0.1, 0.1],
        ['sub', 0.1, 0.9],
        ['sub', 0.9, 0.1],
        ['sub', 0.4, 0.4],
      ],
    },
    // #3
    {
      mission: [
        'enemy sub broke down in perimeter. eliminate it.',
        'enemy mines detected, proceed with caution',
      ],
      looseCondition: [
        ['player', 0.1 , 0.9],
      ],
      otherEntities: [
        ['mine', 0.25, 0.25],
        ['mine', 0.5, 0.25],
        ['mine', 0.55, 0.6],
        ['mine', 0.8, 0.8],
        ['mine', 0.9, 0.1],
        ['rock', 0.35, 1],
        ['rock', 0.6, 0],
      ],
      winCondition: [
        ['sub_disabled', 0.8, 0.35],
      ],
    },
  ];

  const FRIEND_GROUP = 1;
  const ENEMY_GROUP = 2;

  const RADIAN = 180 / Math.PI;

  // MUSIC VARIABLES
  let konamiAudio = { play: () => {} };
  let musicAudio = { play: () => {} };
  let songsLoaded = false;


  // COMPONENTS

  function Input() {
    this.left = 0;
    this.right = 0;
    this.up = 0;
    this.down = 0;
  }

  function Strategy(type, nextSteering, nextAttack) {
    this.type = type;
    this.target = undefined;
    // TODO remove when 'random' isn't a thing anymore
    this.nextSteering = nextSteering || 0.5;
    this.remainingBeforeSteering = 0;
    this.nextAttack = nextAttack || 1;
    this.remainingBeforeAttack = 0;
  }

  function Velocity(speed, dx = 0, dy = 0, dr = 0) {
    this.speed = speed;
    this.dx = dx;
    this.dy = dy;
    this.dr = dr;
  }

  function Position(x, y, r = 0) {
    this.x = x;
    this.y = y;
    this.r = r;
  }

  function Collision(collide, killable, radius, group) {
    this.collide = collide;
    this.killable = killable;
    this.radius = radius;
    this.group = group; // integer indicating if the entity is a friend or a group, so torpedoes can lock on the right kind of entity
  }

  function Ttl(time) {
    this.timeLeft = time;
  }

  function Sprite(alwaysRender, renderer, radarRenderer, debrisRenderer) {
    this.alwaysRender = alwaysRender;
    this.renderer = renderer;
    this.radarRenderer = radarRenderer;
    this.debrisRenderer = debrisRenderer;
  }

  function Ammo(max, reloadTime) {
    this.max = max;
    this.current = max;
    this.reloadTime = reloadTime;
    this.currentTime = 0;
  }

  // RENDER VARIABLES

  const RATIO = 16 / 10;
  const CTX = c.getContext('2d');         // visible canvas
  const BUFFER = c.cloneNode();           // visible portion of map
  const BUFFER_CTX = BUFFER.getContext('2d');
  const TILESET = c.cloneNode();
  const TILESET_CTX = TILESET.getContext('2d');

  const ALPHABET = 'abcdefghijklmnopqrstuvwxyz0123456789.:!-%,/#';
  const CHARSET_ATLAS = {};
  const CHARSET_SIZE = 5; // in px

  for (let i = 0; i < ALPHABET.length; i++) {
    CHARSET_ATLAS[ALPHABET[i]] = i * CHARSET_SIZE;
  }

  const ALIGN_LEFT = 0;
  const ALIGN_CENTER = 1;
  const ALIGN_RIGHT = 2;

  const DASH_FRAME_DURATION = 0.1; // duration of 1 animation frame, in seconds
  let charset = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAANwAAAAFAQMAAAAUpRAlAAAABlBMVEUAAAD///+l2Z/dAAAAAXRSTlMAQObYZgAAAJxJREFUCNcBkQBu/wD/v8//8fhjCMXed5/4xjGP3Ed6X3/c4ACAyAKgAIxhKEIRIGUN5jGMYEjGKlCiyIZQgGMQEIDQBfAA/6Eecv8geQrWMo+cSMakISJBG/7wnPAAjiAIoACMYRhCMSRlCM48lEJIqqoiIkIEQYkiEBAAWRHwAI+f78Hx/+P4xdB8fEcR0Sfc7/hecR3iAICaIKCD0ULSdqTUvwAAAABJRU5ErkJggg==';   // alphabet sprite, filled in by build script, overwritten at runtime
  let animationTime = 0;

  // LOOP VARIABLES

  let currentTime;
  let elapsedTime;
  let lastTime;
  let requestId;
  let running = true;

  // GAMEPLAY HANDLERS

  function hydrate([ type, x, y ]) {
    x *= BUFFER.width;
    y *= BUFFER.height;
    switch (type) {
      case 'player':
        return createEntity(type, {
          ammo: new Ammo(3, 5),
          collision: new Collision(true, konamiIndex !== konamiCode.length, 7, FRIEND_GROUP),
          input: new Input(),
          position: new Position(x, y),
          velocity: new Velocity(40),
          sprite: new Sprite(true, renderPlayerSub, renderPlayerRadar, () => renderDebris('rgb(75,190,250)')),
        });
      case 'sub':
        return createEntity(type, {
          collision: new Collision(true, true, 7, ENEMY_GROUP),
          input: new Input(),
          position: new Position(x, y, rand(0, 360)),
          velocity: new Velocity(20),
          strategy: new Strategy('patrol', 0.5, 1.5),
          sprite: new Sprite(false, renderEnemySub, renderEnemySubRadar, () => renderDebris('rgb(230,90,100)')),
        });
      case 'sub_disabled':
        return createEntity(type, {
          collision: new Collision(true, true, 7, ENEMY_GROUP),
          input: new Input(),
          position: new Position(x, y, rand(0, 360)),
          velocity: new Velocity(20),
          strategy: new Strategy('random', 0.25),
          sprite: new Sprite(false, renderEnemySub, renderEnemySubRadar, () => renderDebris('rgb(230,90,100)')),
        });
      case 'mine':
        return createEntity(type, {
          collision: new Collision(true, true, 9, ENEMY_GROUP),
          position: new Position(x, y),
          velocity: new Velocity(25, 0, 0, choice([1, -1])),
          strategy: new Strategy('guard', 0, 5),
          sprite: new Sprite(false, renderEnemyMine, renderEnemyMineRadar, () => renderDebris('rgb(230,90,100)')),
        });
      case 'rock':
        return createEntity(type, {
          collision: new Collision(true, false, 75),
          position: new Position(x, y, rand(0, 360)),
          velocity: new Velocity(0),
          sprite: new Sprite(true, renderRock),
        });
    }
  }

  // really start level
  function startGame() {
    endTime = 0;

    const level = levels[currentLevel];
    looseCondition = [...level.looseCondition.map(hydrate)];
    // hero is always the 1st loose condition
    hero = looseCondition[0];
    winCondition = level.winCondition.map(hydrate);
    entities = [
      ...level.otherEntities.map(hydrate),
      ...looseCondition,
      ...winCondition,
    ];

    screen = GAME_SCREEN;
  }
  function restartGame() {
    won = lost = false;
    if (currentLevel >= levels.length) {
      currentLevel = 0;
      konamiIndex = 0;
      screen = TITLE_SCREEN;
    } else {
      screen = LEVEL_SCREEN;
    }
  }

  function createEntity(type, components) {
    return {
      ...components,
      echo: { ...components.position },
      online: true,
      type,
    };
  }
  function maintainWorld() {
    // remove dead entities
    entities = entities.filter(({ dead }) => !dead);
    // add raised entities
    if (raised.length > 0) {
      raised.forEach(entity => entities.push(entity));
      raised = [];
    }
  }

  function distanceSquare({ x: x1, y: y1 }, { x: x2, y: y2 }) {
    return Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2);
  }
  function inRange(position1, position2, distance) {
    return Math.pow(distance, 2) > distanceSquare(position1, position2);
  }
  function testCircleCollision(entity1, entity2) {
    const { position: position1, collision: collision1 } = entity1;
    const { position: position2, collision: collision2 } = entity2;
    return (
      collision1.collide
      && collision2.collide
      && inRange(position1, position2, collision1.radius + collision2.radius)
    );
  }
  function constrainToViewport(entity) {
    const { position, collision } = entity;
    position.x = clamp(position.x, 0, BUFFER.width - collision.radius);
    position.y = clamp(position.y, 0, BUFFER.height - collision.radius);
  }
  function fireTorpedo({ position: subPos, ammo }, group) {
    if (ammo) {
      ammo.current -= 1;
    }
    const strategy = new Strategy('cruise');
    const collision = new Collision(true, true, 5, group);
    const sprite = new Sprite(false, renderTorpedo, renderTorpedoRadar, () => renderDebris('rgb(220,240,150)'));
    const ttl = new Ttl(30);
    // send torpedo in same direction as sub is moving/facing
    const dx = calcDxVelocity(subPos, -1);
    const dy = calcDyVelocity(subPos, -1);

    // place torpedo ahead of sub so it doesn't immediately collide with it
    let x = subPos.x + 20*dx;
    let y = subPos.y + 20*dy;

    const position = new Position(x, y, subPos.r);
    const velocity = new Velocity(60, dx, dy);
    const torpedo = createEntity('torpedo', { collision, position, sprite, strategy, ttl, velocity });
    raised.push(torpedo);
    return torpedo;
  }
  function collideEntity(entity) {
    if (entity.collision.killable) {
      // mark entity for removal at end of update() loop
      entity.dead = true;
      if (entity !== hero && entity.type !== 'torpedo') {
        nbSubSunk++;
      }

      // add 3 debris in place of entity
      const { position: { x, y }, velocity: { dx, dy, speed } } = entity;
      const collision = new Collision(false, false);
      const sprite = new Sprite(true, entity.sprite.debrisRenderer);

      [1,2,3].forEach(function(i) {
        const position = new Position(x, y);
        const velocity = new Velocity(
          speed,
          dx / 2 + rand(-2, 2) / 10,
          dy / 2 + rand(-2, 2) / 10,
          rand(1, i+1) * (i%2 ? 1 : -1)
        );
        const ttl = new Ttl(rand(20, 50) / 10);
        raised.push(createEntity('debris', { collision, position, sprite, ttl, velocity }));
      });
    }
  }
  function isEnemy(group) {
    return ({ collision}) => !!collision.group && collision.group !== group;
  }
  // does the current strategy still make sense or should it change to something else?
  function refreshStrategy(entity) {
    const { strategy, position, collision: { group } } = entity;
    if (strategy) {
      switch (strategy.type) {
        case 'patrol':
          // pick a new destination if there is none or it's been reached or if the target is offline
          if (!strategy.target || inRange(position, strategy.target.echo, 15) || !strategy.target.online) {
            entity.strategy.patrolLocked = false;
            strategy.target = {
              echo: new Position(rand(BUFFER.width*0.2, BUFFER.width*0.8), rand(BUFFER.height*0.2, BUFFER.height*0.8)),
              online: true,
            };
          }        // or lockon any enemy within range
          getEnemiesSortedByDistance(entity).forEach(function(enemy) {
            if (enemy.online && !entity.strategy.patrolLocked && inRange(position, enemy.echo, 100)) {
              entity.strategy.target = enemy;
              entity.strategy.patrolLocked = true;
            }
          });
          break;
        case 'lockon':
          const { online, dead } = strategy.target;
          // if target has been already destroyed, or has gone offline, or has exited the radar...
          // TODO 10px should be in a constant of some kind
          if (dead || !online) {
            // ...switch back to moving in a straight line
            entity.strategy = {
              ...strategy,
              type: 'cruise',
              target: undefined,
              nextSteering: 0.5,
              remainingBeforeSteering: 0,
            };
            entity.input = null;
            entity.velocity.dr = 0;
          }
          break;
        case 'cruise':
          // torpedoes can only lock on enemy entities
          getEnemiesSortedByDistance(entity).forEach(function(enemy) {
            // TODO 200 works for torpedos right now, but might need to change when applied to enemy sub range
            if (isWithinRadar(entity, enemy, 200, 45)) {
              entity.strategy = {
                ...strategy,
                type: 'lockon',
                target: enemy,
                nextSteering: 0.1,
                remainingBeforeSteering: 0,
              };
              strategy.target = enemy;
              entity.input = new Input();
            }
          });
          break;
      }
    }
  }

  function angleDifference({ position, velocity }, { echo }) {
    return angleDifference2DVectors({ x: velocity.dx, y: velocity.dy }, { x: echo.x - position.x, y: echo.y - position.y })
  }
  // between 2 vectors, in degree and in range [-180, 180]
  function angleDifference2DVectors({ x: x1, y: y1 }, { x: x2, y: y2}) {
    return (((Math.atan2(y2, x2) - Math.atan2(y1, x1)) * RADIAN + 180) % 360) - 180;
  }
  function isWithinRadar(entity, enemy, radius, angle) {
    const { position } = entity;
    const { echo } = enemy;
    return inRange(position, echo, radius) && Math.abs(angleDifference(entity, enemy)) < angle / 2;
  }

  function getEnemiesSortedByDistance({ position, collision: { group } }) {
    return entities
      .filter(isEnemy(group))
      .sort(({ position: position1 }, { position: position2 }) => {
        const d1 = distanceSquare(position1, position);
        const d2 = distanceSquare(position2, position);
        return d1 < d2 ? -1 : d1 > d2 ? 1 : 0;
      })
  }

  // change direction, fire a torpedo or whatever
  function applyStrategy(entity) {
    const { input, strategy, position, collision: { group } } = entity;
    if (strategy) {
      strategy.remainingBeforeSteering -= elapsedTime;
      if (strategy.remainingBeforeSteering < 0) {
        strategy.remainingBeforeSteering += strategy.nextSteering;

        // steering
        switch (strategy.type) {
          case 'patrol':
          case 'lockon':
            const angle = angleDifference(entity, strategy.target);
            input.left = angle < -5 ? -1 : 0;
            input.right = angle > 5 ? 1 : 0;
            input.up = -1;
            input.down = 0;
            break;
          case 'random':
            input.up = choice([-1, 0]);
            input.left = choice([-1, 0]);
            input.right = choice([1, 0]);
            input.down = choice([1, 0]);
            break;
        }
      }

      strategy.remainingBeforeAttack -= elapsedTime;
      if (strategy.remainingBeforeAttack < 0) {
        strategy.remainingBeforeAttack += strategy.nextAttack;
        strategy.readyToFire = true;
      }

      if (strategy.readyToFire) {
        switch (strategy.type) {
          case 'patrol':
            getEnemiesSortedByDistance(entity).forEach(function(enemy) {
              const { online } = enemy;
              // TODO 200 same as radar size, should come from a prop
              if (online && strategy.readyToFire && isWithinRadar(entity, enemy, 200, 45))  {
                fireTorpedo(entity, entity.collision.group);
                // both the sub and the torpedo lock onto the enemy
                strategy.target = enemy;
                strategy.readyToFire = false;
                strategy.remainingBeforeAttack = strategy.nextAttack;
              }
            });
            break;
          case 'guard':
            // mines can only fire on enemy entities
            getEnemiesSortedByDistance(entity).forEach(function(enemy) {
              const { echo } = enemy;
              // TODO 250 same as radar size, should come from a prop
              if (enemy.online && strategy.readyToFire && inRange(position, echo, 250))  {
                const currentAngle = position.r;
                position.r = angleDifference(entity, enemy) + 90;
                fireTorpedo(entity, group);
                position.r = currentAngle;
                strategy.readyToFire = false;
                strategy.remainingBeforeAttack = strategy.nextAttack;
              }
            });
            break;
        }
      }
    }
  }
  function calcDxVelocity({ r }, radius) {
    return Math.sin(-r / RADIAN) * radius;
  }
  function calcDyVelocity({ r }, radius) {
    return Math.cos(-r / RADIAN) * radius;
  }
  function applyInputToVelocity({ input, position, velocity }) {
    if (input) {
      velocity.dr = input.left + input.right;
      velocity.dx = calcDxVelocity(position, input.up + input.down);
      velocity.dy = calcDyVelocity(position, input.up + input.down);
    }
  }
  function applyVelocityToPosition({ velocity, position }) {
    const distance = velocity.speed * elapsedTime;
    position.x += distance * velocity.dx;
    position.y += distance * velocity.dy;
    position.r = (position.r + distance * velocity.dr) % 360;
  }
  function applyPositionToEcho({ position, echo, sprite, online }) {
    if (hero.online && online) {
      echo.x = position.x;
      echo.y = position.y;
      echo.r = position.r;
    }
  }
  function applyElapsedTimeToTtl(entity) {
    let {ttl} = entity;
    if (ttl) {
      ttl.timeLeft -= elapsedTime;
      if (ttl.timeLeft < 1) {
        // kill entities with zero/negative time to live
        entity.dead = true;
      }
    }
  }
  function reloadTorpedo({ ammo }) {
    if (ammo && ammo.current !== ammo.max) {
      ammo.currentTime += elapsedTime;
      if (ammo.currentTime > ammo.reloadTime) {
        ammo.current += 1;
        ammo.currentTime = (ammo.current === ammo.max) ? 0 : ammo.currentTime - ammo.reloadTime;
      }
      console.log(ammo.currentTime);
    }
  }

  function checkEndGame() {
    if (lost || won) {
      endTime += elapsedTime;
    } else {
      lost = looseCondition.length === looseCondition.filter(({ dead }) => dead).length;
      won = winCondition.length === winCondition.filter(({ dead }) => dead).length;
    }

    if (endTime > 4) {
      if (won) {
        currentLevel += 1;
      }
      screen = END_SCREEN;
    }
  }
  function update() {
    switch (screen) {
      case GAME_SCREEN:
        reloadTorpedo(hero);
        entities.forEach((entity) => {
          refreshStrategy(entity);
          applyStrategy(entity);
          applyInputToVelocity(entity);
          applyVelocityToPosition(entity);
          applyPositionToEcho(entity);
          applyElapsedTimeToTtl(entity);
          constrainToViewport(entity);
        });
        // detect collisions
        let collisions = new Set();
        entities.forEach((entity1, n) => {
          entities.slice(n + 1).forEach((entity2) => {
            if (testCircleCollision(entity1, entity2)) {
              collisions.add(entity1);
              collisions.add(entity2);
            }
          });
        });
        // apply collisions
        collisions.forEach(collideEntity);
        // expire dead entities
        maintainWorld();
        checkEndGame();
        break;
    }
  }
  // SOUND HANDLERS

  function loadSong(song, name) {
    console.log(`loading ${name}...`);

    const player = new CPlayer$1();
    player.init(song);

    let loaded = 0;
    while (loaded < 1) {
      loaded = player.generate();
      console.log(`loaded ${loaded * 100}%`);
    }

    let wave = player.createWave();
    return [
      document.createElement('audio'),
      URL.createObjectURL(new Blob([wave], {type:'audio/wav'})),
    ]
  }

  async function initSound() {
    let [audio, data] = loadSong(songs$1.konamiCode, 'secret song');
    konamiAudio = audio;
    konamiAudio.src = data;

    [audio, data] = loadSong(songs$1.markSparlingSong, 'Mark Sparling\'s song');
    musicAudio = audio;
    musicAudio.src = data;
    musicAudio.loop = true;

    songsLoaded = true;
  }

  // RENDER HANDLERS

  function blit() {
    // copy backbuffer onto visible canvas, scaling it to screen dimensions
    CTX.drawImage(
      BUFFER,
      0, 0, BUFFER.width, BUFFER.height,
      0, 0, c.width, c.height
    );
  }
  function render() {
    BUFFER_CTX.fillStyle = 'rgb(20,35,40)';
    BUFFER_CTX.fillRect(0, 0, BUFFER.width, BUFFER.height);

    switch (screen) {
      case LOADING_SCREEN:
        renderText(songsLoaded ? 'ready to dive!' : 'loading...', BUFFER.width / 2, BUFFER.height / 2, ALIGN_CENTER);
        if (songsLoaded && animationTime > 0.4) {
          renderText('press any key', BUFFER.width / 2, BUFFER.height - 3*CHARSET_SIZE, ALIGN_CENTER);
        }
        break;
      case TITLE_SCREEN:
        renderGrid();
        renderText('js13kgames 2018', BUFFER.width / 2, 2*CHARSET_SIZE, ALIGN_CENTER);
        renderTitle();
        renderText('move: arrows/wasd', 2*CHARSET_SIZE, BUFFER.height / 2 - 2*(CHARSET_SIZE + 2), ALIGN_LEFT);
        renderText('torpedo: space', 2*CHARSET_SIZE, BUFFER.height / 2, ALIGN_LEFT);
        renderText('sonar: f/o', 2*CHARSET_SIZE, BUFFER.height / 2 + 2*(CHARSET_SIZE + 2), ALIGN_LEFT);
        renderText('game: jerome lecomte', BUFFER.width - 2*CHARSET_SIZE, BUFFER.height / 2 - (CHARSET_SIZE + 2), ALIGN_RIGHT);
        renderText('music: mark sparling', BUFFER.width - 2*CHARSET_SIZE, BUFFER.height / 2 + (CHARSET_SIZE + 2), ALIGN_RIGHT);
        if (animationTime > 0.4) {
          renderText('press space to start', BUFFER.width / 2, BUFFER.height - 3*CHARSET_SIZE, ALIGN_CENTER);
        }
        break;
      case LEVEL_SCREEN:
        renderText(`mission #0${currentLevel+1}`, BUFFER.width / 2, BUFFER.height / 2 - 2*(CHARSET_SIZE + 2), ALIGN_CENTER);
        levels[currentLevel].mission.forEach((instruction, i) => {
          renderText(instruction, BUFFER.width / 2, BUFFER.height / 2 + i*2*(CHARSET_SIZE + 2), ALIGN_CENTER);
        });
        if (animationTime > 0.4) {
          renderText('press space to start mission', BUFFER.width / 2, BUFFER.height - 3*CHARSET_SIZE, ALIGN_CENTER);
        }
        break;
      case GAME_SCREEN:
        // uncomment to debug mobile input handlers
        // renderDebugTouch();
        renderGrid();
        entities.forEach(renderRadar);
        entities.forEach(renderEntity);
        renderText(`sonar: ${hero.online ? 'on' : 'off'}line`, BUFFER.width / 2, 2*CHARSET_SIZE, ALIGN_CENTER);
        renderText(`torpedos: ${hero.ammo.current}`, BUFFER.width / 2, BUFFER.height - 3*CHARSET_SIZE, ALIGN_CENTER);
        break;
      case END_SCREEN:
        if (currentLevel >= levels.length) {
          renderTitle();
          renderText('you finished submersible warship 2063', BUFFER.width / 2, BUFFER.height * 0.25 + 2*(CHARSET_SIZE + 2), ALIGN_CENTER);
          renderText('thank you for playing!', BUFFER.width / 2, BUFFER.height * 0.25 + 4*(CHARSET_SIZE + 2), ALIGN_CENTER);
          renderText('press t to tweet your score', BUFFER.width / 2, BUFFER.height * 0.75, ALIGN_CENTER);
          if (animationTime > 0.4) {
            renderText('press space to try again', BUFFER.width / 2, BUFFER.height - 3*CHARSET_SIZE, ALIGN_CENTER);
          }
        } else if (won) {
          // by this time currentLevel has already been increased by 1
          renderText(`mission #0${currentLevel} complete`, BUFFER.width / 2, BUFFER.height / 2, ALIGN_CENTER);
          if (animationTime > 0.4) {
            renderText('press space to continue', BUFFER.width / 2, BUFFER.height - 3*CHARSET_SIZE, ALIGN_CENTER);
          }
        } else {
          renderText('you died!', BUFFER.width / 2, BUFFER.height / 2, ALIGN_CENTER);
          if (animationTime > 0.4) {
            renderText('press space to try again', BUFFER.width / 2, BUFFER.height - 3*CHARSET_SIZE, ALIGN_CENTER);
          }
        }
        break;
    }

    blit();
  }
  async function initTileset() {
    TILESET.width = TILESET.height = 64;
    // cross for tactical grid
    TILESET_CTX.strokeStyle = 'rgb(40,55,50)';
    TILESET_CTX.beginPath();
    TILESET_CTX.moveTo(0, 4);
    TILESET_CTX.lineTo(8, 4);
    TILESET_CTX.stroke();
    TILESET_CTX.closePath();
    TILESET_CTX.beginPath();
    TILESET_CTX.moveTo(4, 0);
    TILESET_CTX.lineTo(4, 8);
    TILESET_CTX.stroke();
    TILESET_CTX.closePath();
  }
  function renderTitle() {
    BUFFER_CTX.save();
    BUFFER_CTX.shadowBlur = 10;
    BUFFER_CTX.strokeStyle = 'rgb(70,105,105)';
    BUFFER_CTX.shadowColor = BUFFER_CTX.strokeStyle;
    BUFFER_CTX.fillStyle = 'rgba(30,60,60,0.5)';
    // S
    BUFFER_CTX.translate(BUFFER.width / 2 - 100, BUFFER.height / 2);
    BUFFER_CTX.save();
    BUFFER_CTX.scale(0.8, 0.8);
    BUFFER_CTX.rotate(35 / RADIAN);
    BUFFER_CTX.beginPath();
    BUFFER_CTX.moveTo(0, 10);
    BUFFER_CTX.arc(0, 10, 20, Math.PI * 1.5, Math.PI * 0.5);
    BUFFER_CTX.arc(0, -10, 20, Math.PI * 0.5, Math.PI * 1.5);
    BUFFER_CTX.closePath();
    BUFFER_CTX.fill();
    BUFFER_CTX.stroke();
    BUFFER_CTX.moveTo(0, 0);
    BUFFER_CTX.restore();
    // U
    BUFFER_CTX.translate(38, 0);
    BUFFER_CTX.beginPath();
    BUFFER_CTX.arc(0, 5, 15, Math.PI * 2, Math.PI);
    BUFFER_CTX.moveTo(15, 5);
    BUFFER_CTX.lineTo(15, -20);
    BUFFER_CTX.lineTo(-15, -20);
    BUFFER_CTX.lineTo(-15, 5);
    BUFFER_CTX.fill();
    BUFFER_CTX.stroke();
    BUFFER_CTX.closePath();
    BUFFER_CTX.moveTo(0, 0);
    // B
    BUFFER_CTX.translate(40, 0);
    BUFFER_CTX.beginPath();
    BUFFER_CTX.arc(0, -10, 10, Math.PI * 1.5, Math.PI * 0.5);
    BUFFER_CTX.moveTo(0, -20);
    BUFFER_CTX.lineTo(-15, -20);
    BUFFER_CTX.lineTo(-15, 20);
    BUFFER_CTX.lineTo(0, 20);
    BUFFER_CTX.moveTo(0, 0);
    BUFFER_CTX.arc(0, 10, 10, Math.PI * 1.5, Math.PI * 0.5);
    BUFFER_CTX.fill();
    BUFFER_CTX.stroke();
    BUFFER_CTX.closePath();
    BUFFER_CTX.moveTo(0, 0);
    // W
    BUFFER_CTX.translate(40, 0);
    BUFFER_CTX.beginPath();
    BUFFER_CTX.moveTo(0, 0);
    BUFFER_CTX.lineTo(7.5, 20);
    BUFFER_CTX.lineTo(22.5, -20);
    BUFFER_CTX.lineTo(-22.5, -20);
    BUFFER_CTX.lineTo(-7.5, 20);
    BUFFER_CTX.lineTo(7.5, -20);
    // BUFFER_CTX.moveTo(-10, -20);
    // BUFFER_CTX.lineTo(10, 20);
    BUFFER_CTX.fill();
    BUFFER_CTX.stroke();
    BUFFER_CTX.closePath();
    // A
    BUFFER_CTX.translate(35, 0);
    BUFFER_CTX.moveTo(0, 0);
    BUFFER_CTX.beginPath();
    BUFFER_CTX.lineTo(0, -20);
    BUFFER_CTX.lineTo(-15, 20);
    BUFFER_CTX.lineTo(15, 20);
    BUFFER_CTX.lineTo(0, -20);
    BUFFER_CTX.fill();
    BUFFER_CTX.stroke();
    BUFFER_CTX.closePath();
    // R
    BUFFER_CTX.translate(40, 0);
    BUFFER_CTX.beginPath();
    BUFFER_CTX.arc(0, -10, 10, Math.PI * 1.5, Math.PI * 0.5);
    BUFFER_CTX.moveTo(0, -20);
    BUFFER_CTX.lineTo(-15, -20);
    BUFFER_CTX.lineTo(-15, 20);
    BUFFER_CTX.lineTo(10, 20);
    BUFFER_CTX.lineTo(0, 0);
    BUFFER_CTX.fill();
    BUFFER_CTX.stroke();
    BUFFER_CTX.closePath();
    BUFFER_CTX.moveTo(0, 0);
    // 2063
    BUFFER_CTX.translate(-100, 70);
    BUFFER_CTX.font = '54px Arial';
    BUFFER_CTX.textAlign = 'center';
    BUFFER_CTX.textBase = 'bottom';
    BUFFER_CTX.fillText('2063', 0, 0);
    BUFFER_CTX.strokeText('2063', 0, 0);
    BUFFER_CTX.restore();
  }
  function renderGrid() {
    BUFFER_CTX.fillStyle = BUFFER_CTX.createPattern(TILESET, 'repeat');
    BUFFER_CTX.fillRect(0, 0, BUFFER.width, BUFFER.height);
  }
  function getRenderPosition(position, echo, alwaysRender) {
    return alwaysRender ? position : echo;
  }

  function renderEntity({ position, echo, sprite }) {
    const pos = getRenderPosition(position, echo, sprite.alwaysRender);

    BUFFER_CTX.save();

    BUFFER_CTX.translate(Math.round(pos.x), Math.round(pos.y));
    BUFFER_CTX.rotate(pos.r / RADIAN);

    sprite.renderer();

    BUFFER_CTX.restore();
  }
  function renderPlayerSub() {
    BUFFER_CTX.shadowBlur = 10;
    BUFFER_CTX.fillStyle = 'rgb(75,190,250)';
    BUFFER_CTX.shadowColor = BUFFER_CTX.fillStyle;
    BUFFER_CTX.beginPath();
    BUFFER_CTX.arc(0, 2, 5, 0, Math.PI*2);
    BUFFER_CTX.fillRect(-2, -10, 4, 12);
    BUFFER_CTX.fill();
    BUFFER_CTX.closePath();
  }
  function renderTorpedo() {
    BUFFER_CTX.shadowBlur = 10;
    BUFFER_CTX.strokeStyle = hero.online ? 'rgb(220,240,150)' : 'rgb(80,100,80)';
    BUFFER_CTX.lineWidth = 3;
    BUFFER_CTX.shadowColor = BUFFER_CTX.strokeStyle;
    BUFFER_CTX.beginPath();
    BUFFER_CTX.moveTo(0, -6);
    BUFFER_CTX.lineTo(0, 2);
    BUFFER_CTX.stroke();
    BUFFER_CTX.moveTo(0, 4);
    BUFFER_CTX.lineTo(0, 6);
    BUFFER_CTX.stroke();
    BUFFER_CTX.closePath();
  }
  function renderEnemySub() {
    BUFFER_CTX.beginPath();
    BUFFER_CTX.shadowBlur = 10;
    BUFFER_CTX.fillStyle = hero.online ? 'rgb(230,90,100)' : 'rgb(55,40,35)';
    BUFFER_CTX.shadowColor = BUFFER_CTX.fillStyle;
    BUFFER_CTX.fillRect(-5, -3, 10, 10);
    BUFFER_CTX.fillRect(-2, -10, 4, 12);
    BUFFER_CTX.fill();
    BUFFER_CTX.closePath();
  }
  function renderEnemyMine() {
    BUFFER_CTX.lineWidth = 2;
    BUFFER_CTX.shadowBlur = 10;
    BUFFER_CTX.shadowColor = BUFFER_CTX.fillStyle = BUFFER_CTX.strokeStyle = hero.online ? 'rgb(230,90,100)' : 'rgb(55,40,35)';
    BUFFER_CTX.beginPath();
    BUFFER_CTX.arc(0, 0, 4, 0, 2*Math.PI);
    BUFFER_CTX.fill();
    BUFFER_CTX.setLineDash([2, 4]);
    BUFFER_CTX.arc(0, 0, 6, 0, 2*Math.PI);
    BUFFER_CTX.stroke();
    BUFFER_CTX.closePath();
  }
  function renderDebris(color) {
    BUFFER_CTX.beginPath();
    BUFFER_CTX.shadowBlur = 10;
    BUFFER_CTX.fillStyle = color;
    BUFFER_CTX.shadowColor = BUFFER_CTX.fillStyle;
    BUFFER_CTX.moveTo(-5, -10);
    BUFFER_CTX.lineTo(5, 0);
    BUFFER_CTX.lineTo(-4, -2);
    BUFFER_CTX.fill();
    BUFFER_CTX.closePath();
  }
  function renderRock() {
    BUFFER_CTX.shadowBlur = 10;
    BUFFER_CTX.strokeStyle = 'rgb(70,105,105)';
    BUFFER_CTX.shadowColor = BUFFER_CTX.strokeStyle;
    BUFFER_CTX.fillStyle = 'rgba(30,60,60,0.5)';
    BUFFER_CTX.beginPath();
    BUFFER_CTX.moveTo(0, -70);
    [
      [-25, -73],
      [-35, -35],
      [-70, -30],
      [-70, -25],
      [-70, -25],
      [-65, 0],
      [-25, 12],
      [-5, 65],
      [12, 73],
      [25, 50],
      [55, 45],
      [75, 0],
      [60, -45],
      [35, -40],
      [38, -71],
      [0, -69],
    ].forEach(function([x, y]) {
      BUFFER_CTX.lineTo(x, y);
    });
    BUFFER_CTX.closePath();
    BUFFER_CTX.fill();
    BUFFER_CTX.stroke();
    BUFFER_CTX.beginPath();
    BUFFER_CTX.moveTo(-50, 20);
    [
      [-70, 25],
      [-50, 50],
      [-25, 50],
      [-25, 25],
    ].forEach(function([x, y]) {
      BUFFER_CTX.lineTo(x, y);
    });
    BUFFER_CTX.closePath();
    BUFFER_CTX.fill();
    BUFFER_CTX.stroke();
  }
  // FIXME need a getPosition that returns either echo or position based on value of sprite.alwaysRender
  // to be used in renderRadar/renderEntity and their derivative... make that a new component...
  function renderRadar(entity) {
    const { position, echo, sprite } = entity;
    if (sprite.radarRenderer) {
      const pos = getRenderPosition(position, echo, sprite.alwaysRender);

      BUFFER_CTX.save();
      BUFFER_CTX.translate(Math.round(pos.x), Math.round(pos.y));

      sprite.radarRenderer(entity);

      BUFFER_CTX.restore();
    }
  }
  function renderTorpedoRadar({ position, echo, sprite }) {
    const pos = getRenderPosition(position, echo, sprite.alwaysRender);
    // lockon radar
    BUFFER_CTX.rotate(pos.r / RADIAN);
    BUFFER_CTX.shadowBlur = 10;
    BUFFER_CTX.strokeStyle = hero.online ? 'rgb(220,240,150)' : 'rgb(80,100,80)';
    BUFFER_CTX.shadowColor = BUFFER_CTX.strokeStyle;
    BUFFER_CTX.fillStyle = hero.online ? 'rgba(80,100,80,0.15)': 'rgba(80,100,80,0.25)';
    BUFFER_CTX.beginPath();
    BUFFER_CTX.moveTo(-4, 0);
    BUFFER_CTX.arc(0, 0, 200, -Math.PI*5/8, -Math.PI*3/8);
    BUFFER_CTX.lineTo(4, 0);
    BUFFER_CTX.fill();
    BUFFER_CTX.stroke();
    BUFFER_CTX.closePath();
  }
  function renderPlayerRadar(entity) {
    const { dashOffset = 0, dashTime = 0 } = entity;
    // radar
    BUFFER_CTX.shadowBlur = 10;
    BUFFER_CTX.strokeStyle = 'rgb(70,105,105)';
    BUFFER_CTX.shadowColor = BUFFER_CTX.strokeStyle;
    BUFFER_CTX.beginPath();
    BUFFER_CTX.arc(0, 0, 100, 0, Math.PI*2);
    BUFFER_CTX.stroke();
    BUFFER_CTX.closePath();
    // proximity alert
    BUFFER_CTX.beginPath();
    BUFFER_CTX.lineDashOffset = dashOffset;
    BUFFER_CTX.setLineDash([4, 8]);
    BUFFER_CTX.arc(0, 0, 40, 0, Math.PI*2);
    BUFFER_CTX.stroke();
    BUFFER_CTX.closePath();
    // TODO should be done in update()
    entity.dashTime = dashTime + elapsedTime;
    if (entity.dashTime > DASH_FRAME_DURATION) {
      entity.dashTime -= DASH_FRAME_DURATION;
      entity.dashOffset = (dashOffset-1) % 12;  // next line dash: 4, 8, 12 <- offset
    }
  }
  function renderEnemySubRadar({ position, echo, sprite }) {
    // lockon radar
    BUFFER_CTX.shadowBlur = 10;
    BUFFER_CTX.shadowColor = BUFFER_CTX.strokeStyle = 'rgb(55,40,35)';
    BUFFER_CTX.beginPath();
    BUFFER_CTX.arc(0, 0, 100, 0, Math.PI*2);
    BUFFER_CTX.stroke();
    BUFFER_CTX.closePath();
    // attack radar
    const pos = getRenderPosition(position, echo, sprite.alwaysRender);
    BUFFER_CTX.save();
    BUFFER_CTX.shadowColor = BUFFER_CTX.strokeStyle = hero.online ? 'rgb(105,45,55)' : 'rgb(55,40,35)';
    BUFFER_CTX.rotate(pos.r / RADIAN);
    BUFFER_CTX.beginPath();
    BUFFER_CTX.moveTo(-4, 0);
    BUFFER_CTX.arc(0, 0, 200, -Math.PI*5/8, -Math.PI*3/8);
    BUFFER_CTX.lineTo(4, 0);
    BUFFER_CTX.stroke();
    BUFFER_CTX.closePath();
    BUFFER_CTX.restore();

  }
  function renderEnemyMineRadar() {
    // attack radar
    BUFFER_CTX.shadowBlur = 10;
    BUFFER_CTX.shadowColor = BUFFER_CTX.strokeStyle = hero.online ? 'rgb(105,45,55)' : 'rgb(55,40,35)';
    BUFFER_CTX.beginPath();
    BUFFER_CTX.arc(0, 0, 250, 0, Math.PI*2);
    BUFFER_CTX.stroke();
    BUFFER_CTX.closePath();
  }
  function renderText(msg, x, y, align = ALIGN_LEFT, scale = 2) {
    const SCALED_SIZE = scale * CHARSET_SIZE;
    const ALIGN_OFFSET =
      align === ALIGN_RIGHT ? msg.length :
      align === ALIGN_CENTER ? msg.length / 2 :
      0;
    [...msg].forEach((c, i) => {
      if (c in CHARSET_ATLAS) {
        BUFFER_CTX.drawImage(
          charset,
          CHARSET_ATLAS[c], 0, CHARSET_SIZE, CHARSET_SIZE,
          Math.floor(x + (i - ALIGN_OFFSET)*(SCALED_SIZE + scale)), Math.floor(y), SCALED_SIZE, SCALED_SIZE
        );
      }
    });
  }
  // LOOP HANDLERS

  function loop() {
    if (running) {
      requestId = requestAnimationFrame(loop);
      render();
      currentTime = Date.now();
      elapsedTime = (currentTime - lastTime) / 1000;
      animationTime += elapsedTime;
      if (animationTime > 1) {
        animationTime -= 1;
      }
      update();
      lastTime = currentTime;
    }
  }
  function toggleLoop(value) {
    running = value;
    if (running) {
      lastTime = Date.now();
      loop();
    } else {
      cancelAnimationFrame(requestId);
    }
  }
  // EVENT HANDLERS

  onload = async (e) => {
    // the real "main" of the game
    document.title = 'SUBmersible WARship 2063';

    onresize();
    // load charset so we can write 'loading...' on screen
    charset = await loadImg(charset);

    toggleLoop(true);

    // TODO put this is a web worker so the loading animation loop can work
    setTimeout(function() {
      initTileset();
      initSound();
    }, 100);
  };

  onresize = () => {
    // fit canvas in screen while maintaining aspect ratio
    c.width = BUFFER.width = innerWidth > innerHeight * RATIO ? innerHeight * RATIO : innerWidth;
    c.height = BUFFER.height = innerWidth > innerHeight * RATIO ? innerHeight : innerWidth / RATIO;

    // disable smoothing on image scaling
    CTX.imageSmoothingEnabled = BUFFER_CTX.imageSmoothingEnabled = false;
  };

  // UTILS

  document.onvisibilitychange = (e) => {
    // pause loop and game timer when switching tabs
    toggleLoop(!e.target.hidden);
  };

  function loadImg(dataUri) {
    return new Promise((resolve) => {
      let img = new Image();
      img.onload = () => resolve(img);
      img.src = dataUri;
    });
  }
  // INPUT HANDLERS

  onkeydown = (e) => {
    // prevent itch.io from scrolling the page up/down
    e.preventDefault();

    if (!e.repeat) {
      switch (screen) {
        case GAME_SCREEN:
          switch (e.code) {
            case 'ArrowLeft':
            case 'KeyA':
              hero.input.left = -1;
              break;
            case 'ArrowUp':
            case 'KeyW':
              hero.input.up = -1;
              break;
            case 'ArrowRight':
            case 'KeyD':
              hero.input.right = 1;
              break;
            case 'ArrowDown':
            case 'KeyS':
              hero.input.down = 1;
              break;
            case 'Space':
              if (!hero.dead && hero.ammo.current > 0) {
                fireTorpedo(hero, hero.collision.group);
              }
              break;
            case 'KeyP':
              // Pause game as soon as key is pressed
              toggleLoop(!running);
              break;
          }
          break;
      }
    }
  };

  onkeyup = (e) => {
    switch (screen) {
      case LOADING_SCREEN:
        musicAudio.play();
        screen = TITLE_SCREEN;
        break;
      case TITLE_SCREEN:
        if (e.which === konamiCode[konamiIndex]) {
          konamiIndex++;
          if (konamiIndex === konamiCode.length) {
            // secret code complete
            konamiAudio.play();
          }
        } else if (e.code === 'Space') {
          screen = LEVEL_SCREEN;
        }
        break;
      case LEVEL_SCREEN:
        if (e.code === 'Space') {
          startGame();
        }
        break;
      case GAME_SCREEN:
        switch (e.code) {
          case 'ArrowLeft':
          case 'KeyA':
            hero.input.left = 0;
            break;
          case 'ArrowRight':
          case 'KeyD':
            hero.input.right = 0;
            break;
          case 'ArrowUp':
          case 'KeyW':
            hero.input.up = 0;
            break;
          case 'ArrowDown':
          case 'KeyS':
            hero.input.down = 0;
            break;
          case 'KeyO': // when playing with arrows
          case 'KeyF': // when playing with WASD
            hero.online = !hero.online;
            hero.switchModeTime = currentTime;
            break;
        }
        break;
      case END_SCREEN:
        switch (e.code) {
          case 'KeyT':
            open(`https://twitter.com/intent/tweet?text=I%20sunk%20${nbSubSunk||0}%20enemy%20submarines%20in%20SUBmersible%20WARship%202063%20by%20@herebefrogs%20for%20@js13kgames%202018%3A%20https%3A%2F%2Fgoo.gl%2FHLo6Df`, '_blank');
            break;
          case 'Space':
            restartGame();
            break;
        }
        break;
    }
  };

  // MOBILE INPUT HANDLERS

  // let minX = 0;
  // let minY = 0;
  // let maxX = 0;
  // let maxY = 0;
  // let MIN_DISTANCE = 44; // in px
  // let touches = [];

  // // adding onmousedown/move/up triggers a MouseEvent and a PointerEvent
  // // on platform that support both (duplicate event, pointer > mouse || touch)
  // ontouchstart = onpointerdown = (e) => {
  //   e.preventDefault();
  //   switch (screen) {
  //     case GAME_SCREEN:
  //       [maxX, maxY] = [minX, minY] = pointerLocation(e);
  //       break;
  //   }
  // };

  // ontouchmove = onpointermove = (e) => {
  //   e.preventDefault();
  //   switch (screen) {
  //     case GAME_SCREEN:
  //       if (minX && minY) {
  //         setTouchPosition(pointerLocation(e));
  //       }
  //       break;
  //   }
  // }

  // ontouchend = onpointerup = (e) => {
  //   e.preventDefault();
  //   switch (screen) {
  //     case TITLE_SCREEN:
  //       screen = LEVEL_SCREEN;
  //       break;
  //     case LEVEL_SCREEN:
  //       startGame();
  //       break;
  //     case GAME_SCREEN:
  //       // stop hero
  //       hero.input.left = hero.input.right = hero.input.up = hero.input.down = 0;
  //       // end touch
  //       minX = minY = maxX = maxY = 0;
  //       break;
  //     case END_SCREEN:
  //       restartGame();
  //       break;
  //   }
  // };

  // // utilities
  // function pointerLocation(e) {
  //   return [e.pageX || e.changedTouches[0].pageX, e.pageY || e.changedTouches[0].pageY];
  // };

  // function setTouchPosition([x, y]) {
  //   // touch moving further right
  //   if (x > maxX) {
  //     maxX = x;
  //     if (maxX - minX > MIN_DISTANCE) {
  //       hero.input.right = 1;
  //     }
  //   }
  //   // touch moving further left
  //   else if (x < minX) {
  //     minX = x;
  //     if (maxX - minX > MIN_DISTANCE) {
  //       hero.input.left = -1;
  //     }
  //   }
  //   // touch reversing left while hero moving right
  //   else if (x < maxX && hero.input.right) {
  //     minX = x;
  //     hero.input.right = 0;
  //   }
  //   // touch reversing right while hero moving left
  //   else if (minX < x && hero.input.left) {
  //     maxX = x;
  //     hero.input.left = 0;
  //   }

  //   // touch moving further down
  //   if (y > maxY) {
  //     maxY = y;
  //     if (maxY - minY > MIN_DISTANCE) {
  //       hero.input.down = 1;
  //     }
  //   }
  //   // touch moving further up
  //   else if (y < minY) {
  //     minY = y;
  //     if (maxY - minY > MIN_DISTANCE) {
  //       hero.input.up = -1;
  //     }
  //   }
  //   // touch reversing up while hero moving down
  //   else if (y < maxY && hero.input.down) {
  //     minY = y;
  //     hero.input.down = 0;
  //   }
  //   // touch reversing down while hero moving up
  //   else if (minY < y && hero.input.up) {
  //     maxY = y;
  //     hero.input.up = 0;
  //   }

  //   // uncomment to debug mobile input handlers
  //   // addDebugTouch(x, y);
  // };

  // function addDebugTouch(x, y) {
  //   touches.push([x / innerWidth * BUFFER.width, y / innerHeight * BUFFER.height]);
  //   if (touches.length > 10) {
  //     touches = touches.slice(touches.length - 10);
  //   }
  // };

  // function renderDebugTouch() {
  //   let x = maxX / innerWidth * BUFFER.width;
  //   let y = maxY / innerHeight * BUFFER.height;
  //   renderDebugTouchBound(x, x, 0, BUFFER.height, '#f00');
  //   renderDebugTouchBound(0, BUFFER.width, y, y, '#f00');
  //   x = minX / innerWidth * BUFFER.width;
  //   y = minY / innerHeight * BUFFER.height;
  //   renderDebugTouchBound(x, x, 0, BUFFER.height, '#ff0');
  //   renderDebugTouchBound(0, BUFFER.width, y, y, '#ff0');

  //   if (touches.length) {
  //     BUFFER_CTX.strokeStyle = BUFFER_CTX.fillStyle =   '#02d';
  //     BUFFER_CTX.beginPath();
  //     [x, y] = touches[0];
  //     BUFFER_CTX.moveTo(x, y);
  //     touches.forEach(function([x, y]) {
  //       BUFFER_CTX.lineTo(x, y);
  //     });
  //     BUFFER_CTX.stroke();
  //     BUFFER_CTX.closePath();
  //     BUFFER_CTX.beginPath();
  //     [x, y] = touches[touches.length - 1];
  //     BUFFER_CTX.arc(x, y, 2, 0, 2 * Math.PI)
  //     BUFFER_CTX.fill();
  //     BUFFER_CTX.closePath();
  //   }
  // };

  // function renderDebugTouchBound(_minX, _maxX, _minY, _maxY, color) {
  //   BUFFER_CTX.strokeStyle = color;
  //   BUFFER_CTX.beginPath();
  //   BUFFER_CTX.moveTo(_minX, _minY);
  //   BUFFER_CTX.lineTo(_maxX, _maxY);
  //   BUFFER_CTX.stroke();
  //   BUFFER_CTX.closePath();
  // };

}());
