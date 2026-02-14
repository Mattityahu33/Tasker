// client/src/types/types.jsx
// Type definitions for the TimeFlow application

/**
 * @typedef {'Startup'|'Work'|'Education'|'Financial'} LifeDomain
 */

/**
 * @typedef {Object} TimeBlock
 * @property {string} id
 * @property {'shift'|'free'|'sleep'} type
 * @property {Date} startTime
 * @property {Date} endTime
 * @property {string} [title]
 * @property {'available'|'low-energy'|'recovery'} [status]
 */

/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {LifeDomain} domain
 * @property {number} duration
 * @property {'low'|'medium'|'high'} energyLevel
 * @property {'low'|'medium'|'high'} priority
 * @property {boolean} completed
 * @property {string} [description]
 * @property {string[]} [tags]
 */

/**
 * @typedef {Object} Milestone
 * @property {string} id
 * @property {string} title
 * @property {boolean} completed
 * @property {Date} [dueDate]
 */

/**
 * @typedef {Object} Goal
 * @property {string} id
 * @property {string} title
 * @property {LifeDomain} domain
 * @property {string} description
 * @property {number} progress
 * @property {Milestone[]} milestones
 * @property {Date} [targetDate]
 */

/**
 * @typedef {Object} Recommendation
 * @property {string} id
 * @property {string} taskId
 * @property {string} reason
 * @property {string} [goalId]
 * @property {TimeBlock} [timeSlot]
 * @property {number} score
 */

/**
 * @typedef {Object} UserSettings
 * @property {LifeDomain[]} lifeDomains
 * @property {{start:string,end:string}} workingHours
 * @property {{start:string,end:string}} sleepHours
 * @property {{considerEnergyLevels:boolean,prioritizeLongTermGoals:boolean,balanceAcrossDomains:boolean}} recommendationBehavior
 * @property {'light'|'dark'|'system'} theme
 */

/**
 * @typedef {Object} AnalyticsData
 * @property {Record<LifeDomain, number>} timeByDomain
 * @property {number} completionRate
 * @property {number} streakDays
 * @property {{date:string,completed:number,total:number}[]} weeklyProgress
 */

// Runtime exports for use in other files (empty objects for type checking)
export const Task = {};
export const Goal = {};
export const TimeBlock = {};
export const Recommendation = {};
export const Milestone = {};
export const UserSettings = {};
export const AnalyticsData = {};
export const LifeDomain = {};
