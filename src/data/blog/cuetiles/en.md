---
title: "The Brave New World Where Software Costs Nothing. Welcome to CueTiles"
slug: "cuetiles"
date: 2026-12-16
description: "I wanted a box with big buttons that plays sounds to a crowd. The box cost a fortune, the software was either expensive or from 1994, and two hours before a show for 700 kids my old player died. So I built my own, and now it's yours."
lang: "en"
tags: ["CueTiles", "soundboard", "live sound", "software", "open source"]
---

Welcome to the brave new world, where software costs nothing to make.

And welcome to CueTiles. It does one thing: it plays sounds to a crowd. You tap a tile, the sound plays.

Here is why it exists.

![CueTiles playing two tracks mid-crossfade, twelve coloured tiles on an iPad](/img/blog/cuetiles.jpg)

## The box with the buttons

One day I saw a wonderful theater production: an audiobook, read live. The people running the sound used a real physical instrument for it, a box called the Instant Replay. Rows of big buttons, a sound on every button. Press one and it plays.

I loved it. The buttons, the look, the whole idea. So I went to buy one.

The price destroyed me on the spot. For a guy running his own little shows, it was out of the question.

Then it hit me like a brick in the face: there must be a better way. That box should exist as software.

## The search

So I went looking.

I tried a fair number of these programs and found that nothing good is free. The paid ones come at a hefty price. The free ones date from about 1994, were written for some radio station, and have been forgotten ever since. A whole genre of software where you ought to be able to pick anything you like, and you can't.

For quite a while I lived with a Windows app. It was ugly, but it played. It took only WAV files, so Audacity stayed open at all times: convert, cut, fix, and only then play. It couldn't fade, so I sat with my hand on the volume and faded in and out myself, which was maddening. It couldn't crossfade either. I did the crossfades by hand too.

## Two hours before the show

Recently I was asked to help at a community event, and a rather unusual one: Santa Claus was coming. About 700 kids showed up, far more than I expected, and there was a lot of music to play.

I like helping with things like this, and I had already put in a good deal of time so that people could have some fun at Christmas.

Two hours before the doors opened, I sat down to set up my old player. It died on me. It simply would not work.

I was furious. Then I opened my Fable 5.2 and thought: wait. I have all the tooling. What am I waiting for?

Twenty minutes later, the software was written.

You might call it vibe coded, and I won't argue. It was. But I have spent years routing sound and writing Mac apps. I knew what I was doing.

The event went splendidly. The music was blaring, the kids were jumping and screaming and happy, and Santa Claus kept everybody merry. It worked. I closed my laptop and went home.

## "You're not that bad"

Two days later I noticed the app was still open, sitting behind everything else on my screen. I pulled it up and thought: actually, you're not that bad.

So I spent several more days fixing everything that had ever annoyed me in this kind of software.

- **Trimming.** Cut the start and the end of a sound right in the app. No more Audacity.
- **Fades and crossfades.** The app does them. My hand is free.
- **Tiles you can configure.** Change the colours, add emojis, put each tile where you want it.
- **Keyboard.** Play the whole board from the keys.

## One more thing: the remote

Then I remembered the one thing I had missed at every single show: a remote control.

The app runs on my Mac, and the Mac is wired to the sound system. But I want to stand near the stage with an iPad in my hands.

The iPad can play sounds on its own, and that works. It just isn't always what I need, because the Mac has audio outputs the iPad doesn't.

So I built a paired mode. You build your soundboard on the Mac and play it from the iPad over the network. The Mac makes the sound; the iPad is the control surface. It is a completely different way to run a show.

The iPad also got a couple of things I had always wanted.

To rule out accidental touches, you can switch it to drag-to-play. Press a tile and drag it **up**, and it plays in the hall. Press it and drag it **down**, and it plays only on your preview output, so you can hear a tile in your headphones before the hall does. That alone makes my life much easier.

## The little things people charge for

Next came a few things I had always wanted and never had. People charge a lot of money for them, and yet they are simply part of every Mac.

A proper sound mixer. An output chooser that sends each thing where it belongs: the hall here, the preview there, a recording into a file.

And a microphone pass-through, which solved one more old problem. I own two very good DJI lapel mics and wanted my team to use them, but I could never get them into my sound setup. The choice was to install some complicated software on the Mac to pass them through to the hall, or to fall back on my old radio mics, with their terrible gain, that people have to carry in their hands. I fell back on the radio mics.

Now the Mac can pass a microphone straight into the hall. To be honest, this is the part that still needs a lot of testing. I wrote it away from the hall, I haven't heard it in a real room yet, and I don't know how it behaves with feedback. Treat it as an experiment.

Here is what strikes me most. All of this already exists on a Mac. Sound routing, playback, trimming, mixing: it's all there. Nobody had taken the time to put it together.

## Here it is

So, fine. Here it is. It's all here, and it's for you.

I have done this work already, so you don't have to spend your tokens on it, or dig around working out how it's done.

Have it. It's all yours.

- **Mac:** [download CueTiles](https://github.com/nurked/cuetiles/releases/latest)
- **iPhone and iPad:** on its way to the App Store
- **Source code:** [github.com/nurked/cuetiles](https://github.com/nurked/cuetiles)

Free. No ads. No accounts.
