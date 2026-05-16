// ApexGrid Global State
export const state = {
  isAuthenticated: false,
  currentPage: 'live',
  chipsTab: 'global',
  paddockTab: 'comms',
  user: {
    name: 'DRIVER_X', tag: 'driver_x', xp: 68210, rank: 5,
    credits: 2450, chips: 1250, streak: 7, level: 'GRID MASTER',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBP6J5JSK3IIc86UNdriVi24B0EbIktjYB3h7TGb0_8o0ZKu_rwIq4HgqwHGHHfeUX_TxmEyavhqNl_bCQnjdpocjLgZB2yf4asAXw741FjFQKr-Wl4dETRsexcDqHw51rEUHMY8N6E-PXdmCUZlY-kZTVHXRYGBxMZJGx659YJ31eR_FnAwB5JwZ7TMw0k2HU2tTWkfu4RMaExfih1Rat53d73WkTfOUnmnJN0RQ9xHVzRnTaRon4Yr2sHX39BM9zzeqloKx7htMg'
  },
  race: {
    name: 'SAKHIR GRAND PRIX', circuit: 'SAKHIR CIRCUIT',
    lap: 42, totalLaps: 57,
    raceTarget: new Date(Date.now() + 2*86400000 + 14*3600000 + 38*60000 + 5000),
    predTarget: new Date(Date.now() + 4*3600000 + 12*60000 + 45000)
  },
  leaderboard: [
    { pos: 1, name: 'LECLERC_S', xp: 92540, trend: 'up', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAUo5l1mPLvMWPyNh2GFK12aSNDxAgLOQz-YimJl4hy1eByIEFrfxCtIPFzj7Ug0W1Pn4iowVqAOEcR_c9JeVdDYRQkHBaTTUAoD0rb6QA04w7n2WDmBcQVNTs87zFfflETNQGu3QS2pqw5akYjYoeCkbcWpv5VvMXNv6wMlxqusccFv0JVI84k0ecoxfFgPuz0dj_zwVHHgqwRDZiQ11_qIPobOFKFGZcYndHGvNE8doQr6yor92vpNyz3glLTfI2kOwapb-oNJ0' },
    { pos: 2, name: 'VERSTAPPEN_V', xp: 84200, trend: 'neutral', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKYPckrIg5GCowbVw-g1YW_9vLmatHHLegegctvAkile43VrC9qjRtDgBUCfKwTIROVMeedszjZ1faWmsUwK-IPLRtVmpSbJSATC6o1hjo8WvrBcGTXsdhXsFecULxFoS9z-EfFLrYRZKZecWJkIlYJV_OsRbDLDAjvJQKMJB4fdzOUDmJp5N3Hrag2QbET5GJdCbGEkEf7NxrdJKxVwj6wowo1AFliAqghKHTbV6MvyByw_wGq4Ai3al9lDrXFcGsnzAf_WCxz1A' },
    { pos: 3, name: 'HAMILTON_L', xp: 79800, trend: 'neutral', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYJNf9bfmQDm8h3k_R5PTzhEg55fn78McSjC--RHa4OdgryIWU_o7C6osclttTfxJ-U91y5KUCn64v472ZNUXI-1hT2KmkhhBlv8yNb1znJ8YEwvxxuqum_PATNYjWnIpjD4TCg8A5nidGF3yCjXITv-jCTiHZADiBsgQes2lXU_jjj4iBvreusJpWAH357eAZK26JMwM5bw0iu4x-_x-VYYuvoLwQgzlijkBadDwObG08yZBVDStoD2HB_LUiyp46NgPE6b4jLN0' },
    { pos: 4, name: 'SAINZ_CARLOS', xp: 72450, trend: 'up', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_Ex4thHHe-OtA689NeAMcA6sXnthTlaUDesyBevp2Ol0zV-HFmfsccKf-QkE1kyNQJxrTQoZsZWhoGypddKG1Wyl0fIJ0J_qm2xXzOf7d0U9nm1pKziPofwznFpmYpaCjQbuRiIJz-GqBxkw5YwyEs_pMP3c7RUPeLM8wKOxBjcWqm-HQffW01kK8Ym64ZWihvOmN55AvXiW4wod8a7bkmkabue9cSaQ_LUIwzXCJjQfL8HlPyQG6o2V-zC1RNodfbSZqpKo4zdE' },
    { pos: 5, name: 'YOU (DRIVER_X)', xp: 68210, trend: 'neutral', isUser: true, avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBP6J5JSK3IIc86UNdriVi24B0EbIktjYB3h7TGb0_8o0ZKu_rwIq4HgqwHGHHfeUX_TxmEyavhqNl_bCQnjdpocjLgZB2yf4asAXw741FjFQKr-Wl4dETRsexcDqHw51rEUHMY8N6E-PXdmCUZlY-kZTVHXRYGBxMZJGx659YJ31eR_FnAwB5JwZ7TMw0k2HU2tTWkfu4RMaExfih1Rat53d73WkTfOUnmnJN0RQ9xHVzRnTaRon4Yr2sHX39BM9zzeqloKx7htMg' },
    { pos: 6, name: 'NORRIS_LANDO', xp: 64900, trend: 'down', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBy6vr1sM8L5VD56B65P5RqQ3sPYsASo-V28Fcs09o9s5032_GOvIfX5x12ZQ4Uxyi4g5roBpITJnYir6AkVB1WVVisWTi0QAVzdvjcWCl2T8_aJUBgIdQyCOp0f3ZZYXpv_rub1AYJESorC_lgy9IjeYqGYU4C5u0MfvOZI_Vr4qHxSASQ4WjpEI9SxyUX34tBkg-9OAaH55LaSJUONa9Fmu-SxWYNbflONVRMPgEp9-ajfGoagZdBkp8w7rUBqVlV-pPDqFtWU0Y' },
    { pos: 7, name: 'PIASTRI_O', xp: 61150, trend: 'up', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiZdYa7prZSQzFgGzmc_TjCarS1K6NfnD0joeZd8qvYCOFlK9Y9bGGwhAEKf-fw3X4yItT_h870XoOegr7jopy8e-73W60YmfW6_S3_yuqrL51W9bGndf_0qyoP0V46d6t7DP7wMnH3oMp-nKyd2079ftBsS1R6zh8JEjBbRHVRJqkQB4UCtxGCkFHLnEYKySe0FohBB8EbiCPQsMOBSu82V6gVw1bmOlbgA56xbrNRlBYstwzn1EDHlfeK8TOKtMiwoP0avh7uJA' }
  ],
  friendsBoard: [
    { pos: 1, name: 'Vortex_RX', xp: 88400, trend: 'up', online: true },
    { pos: 2, name: 'Ghost_Racer_01', xp: 76200, trend: 'up', online: true },
    { pos: 3, name: 'Valkyrie_Actual', xp: 72150, trend: 'neutral', online: false },
    { pos: 4, name: 'Nitro_Fist', xp: 68400, trend: 'up', online: true },
    { pos: 5, name: 'YOU (DRIVER_X)', xp: 64200, trend: 'up', online: true, isUser: true },
    { pos: 6, name: 'Shadow_Sector', xp: 59100, trend: 'down', online: false },
    { pos: 7, name: 'Apex_Predator', xp: 54800, trend: 'up', online: true }
  ],
  messages: [
    { user: 'Lewis_Vortex', msg: 'Check the telemetry for turn 4. My setup is losing time on the exit.', time: '14:02 UTC', online: true, rival: false },
    { user: 'Rival_Shift', msg: "I'm coming for that top spot. Don't blink.", time: '13:45 UTC', online: true, rival: true },
    { user: 'Aero_Dynamics', msg: 'The new aerodynamic package looks promising for Spa...', time: 'Yesterday', online: false, rival: false }
  ],
  liveDrivers: [
    { code: 'VER', name: 'VERSTAPPEN', interval: '--', lap: '1:34.402', gap: 'LEADER', color: '#00eefc' },
    { code: 'LEC', name: 'LECLERC', interval: '+2.404', lap: '1:34.112', gap: '↓ 0.2', color: '#ffb4aa' },
    { code: 'HAM', name: 'HAMILTON', interval: '+8.120', lap: '1:34.801', gap: '+0.4', color: '#ffffff' }
  ],
  chatFeed: [
    { id: '01', user: 'F1_FAN_001', msg: 'Hamilton closing the gap in S2! DRS might not be enough here.', color: '#00eefc' },
    { id: '02', user: 'RACE_STRAT_MASTER', msg: 'Ferrari needs to pit Leclerc now if they want to cover the undercut.', color: '#ffb4aa' },
    { id: '03', user: 'GRID_WATCHER', msg: 'Yellow flag in Sector 1? Looks like a spin for Sargeant.', color: '#00eefc' }
  ]
};

export function setState(key, val) { state[key] = val; }
