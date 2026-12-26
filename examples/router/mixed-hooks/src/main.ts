import { ConsoleSink, LoggerConfiguration, LogLevel } from '@aurelia/kernel';
import { RouterConfiguration } from '@aurelia/router';
import Aurelia from 'aurelia';
import { HookSink } from './hook-sink';
import { Hook3 } from './hooks';
import { MyApp } from './my-app';

Aurelia
  .register(
    LoggerConfiguration.create({ level: LogLevel.debug, sinks: [ConsoleSink, HookSink] }),
    RouterConfiguration,
    Hook3,
  )
  .app(MyApp)
  .start();
